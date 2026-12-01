import { Fifa, Table } from 'fifatables';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ImportSource, SqlRow, isT3dbSource } from './importer-model';
import { rawTableName } from './importer-schema';
import { decodeFifaText, parseTsvLine } from './importer-table-reader';
import { asNumber, asText, isoDate, quote, resolveNationalityCode } from './importer-values';
import { DatabaseSync } from './runtime-sqlite';

export const tableRows = (db: DatabaseSync, fifa: Fifa, table: Table): SqlRow[] =>
  db.prepare(`SELECT * FROM ${quote(rawTableName(fifa, table))}`).all() as SqlRow[];

export const mapBy = (rows: SqlRow[], key: string, value: string): Map<number, string> =>
  new Map(rows.map((row) => [asNumber(row[key]), asText(row[value])]));

export const optionalTableRows = (db: DatabaseSync, fifa: Fifa, table: Table): SqlRow[] => {
  const tableName = rawTableName(fifa, table);
  const exists = db
    .prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = ?")
    .get(tableName);
  return exists ? tableRows(db, fifa, table) : [];
};

export const playerNamesById = (db: DatabaseSync, fifa: Fifa): Map<number, string> => {
  const names = mapBy(tableRows(db, fifa, Table.PlayerNames), 'nameid', 'name');
  for (const row of optionalTableRows(db, fifa, Table.DcPlayerNames)) {
    const nameId = asNumber(row['nameid']);
    if (!names.has(nameId)) names.set(nameId, asText(row['name']));
  }
  return names;
};

export const sourceSnapshotDate = (source: ImportSource): string => {
  const { fifa } = source;
  if (fifa === Fifa.Fifa11) return '2010-10-01';
  if (isT3dbSource(source)) {
    const exportDate = source.database.readTable('version').rows[0]?.['exportdate'];
    return isoDate(exportDate ?? 0) ?? `${Number(fifa.slice(4)) - 1}-10-01`;
  }
  const sourcePath = source.path;
  const path = join(sourcePath, 'version.txt');
  const lines = decodeFifaText(readFileSync(path)).split(/\r?\n/);
  const header = parseTsvLine(lines[0]);
  const values = parseTsvLine(lines[1]);
  return isoDate(values[header.indexOf('exportdate')]) ?? `${Number(fifa.slice(4)) - 1}-10-01`;
};

export const numericLinks = (rows: SqlRow[], key: string, value: string): Map<number, number> =>
  new Map(rows.map((row) => [asNumber(row[key]), asNumber(row[value])]));

const nationalityCodes = (
  nationRows: SqlRow[],
  nationalityCodeFallback: ReadonlyMap<number, string>,
): Map<number, string> => {
  return new Map(
    nationRows.map((row) => {
      const nationId = asNumber(row['nationid']);
      return [
        nationId,
        resolveNationalityCode(nationId, row['isocountrycode'], nationalityCodeFallback),
      ];
    }),
  );
};

export const canonicalContext = (
  db: DatabaseSync,
  importSource: ImportSource,
  nationalityCodeFallback: ReadonlyMap<number, string>,
) => {
  const { fifa } = importSource;
  const version = Number(fifa.slice(4));
  const snapshot = sourceSnapshotDate(importSource);
  const names = playerNamesById(db, fifa);
  const nationRows = tableRows(db, fifa, Table.Nations);
  const nations = mapBy(nationRows, 'nationid', 'nationname');
  const nationCodes = nationalityCodes(nationRows, nationalityCodeFallback);
  const teamRows = tableRows(db, fifa, Table.Teams);
  const leagueRows = tableRows(db, fifa, Table.Leagues);
  const teams = mapBy(teamRows, 'teamid', 'teamname');
  const leagues = mapBy(leagueRows, 'leagueid', 'leaguename');
  const teamIds = new Set(teamRows.map((row) => asNumber(row['teamid'])));
  const leagueIds = new Set(leagueRows.map((row) => asNumber(row['leagueid'])));
  const refereeRows = tableRows(db, fifa, Table.Referee);
  const stadiumRows = tableRows(db, fifa, Table.Stadiums);
  const refereeIds = new Set(refereeRows.map((row) => asNumber(row['refereeid'])));
  const stadiumIds = new Set(stadiumRows.map((row) => asNumber(row['stadiumid'])));
  const leagueRowsById = new Map(leagueRows.map((row) => [asNumber(row['leagueid']), row]));
  const teamLeagues = numericLinks(
    tableRows(db, fifa, Table.LeagueTeamLinks),
    'teamid',
    'leagueid',
  );
  const rowTeamNations = numericLinks(
    optionalTableRows(db, fifa, Table.RowTeamNationLinks),
    'teamid',
    'nationid',
  );
  const teamNations = numericLinks(
    optionalTableRows(db, fifa, Table.TeamNationLinks),
    'teamid',
    'nationid',
  );
  const memberships = new Map<number, SqlRow[]>();
  for (const row of tableRows(db, fifa, Table.TeamPlayerLinks)) {
    const id = asNumber(row['playerid']);
    memberships.set(id, [...(memberships.get(id) ?? []), row]);
  }
  return {
    db,
    fifa,
    version,
    snapshot,
    names,
    nations,
    nationCodes,
    teamRows,
    leagueRows,
    teams,
    leagues,
    teamIds,
    leagueIds,
    refereeRows,
    stadiumRows,
    refereeIds,
    stadiumIds,
    leagueRowsById,
    teamLeagues,
    rowTeamNations,
    teamNations,
    memberships,
  };
};

export type CanonicalContext = ReturnType<typeof canonicalContext>;
