import { Table } from 'fifatables';

import { RawRow } from './importer-model';
import { SourceValidationAccumulator, sampleValue, tableIssueFile } from './importer-table-reader';

export const relationshipChecks: {
  table: Table;
  field: string;
  targetTable: Table;
  targetField: string;
}[] = [
  {
    table: Table.LeagueTeamLinks,
    field: 'leagueid',
    targetTable: Table.Leagues,
    targetField: 'leagueid',
  },
  {
    table: Table.LeagueTeamLinks,
    field: 'teamid',
    targetTable: Table.Teams,
    targetField: 'teamid',
  },
  {
    table: Table.TeamPlayerLinks,
    field: 'teamid',
    targetTable: Table.Teams,
    targetField: 'teamid',
  },
  {
    table: Table.TeamPlayerLinks,
    field: 'playerid',
    targetTable: Table.Players,
    targetField: 'playerid',
  },
  {
    table: Table.TeamStadiumLinks,
    field: 'teamid',
    targetTable: Table.Teams,
    targetField: 'teamid',
  },
  {
    table: Table.TeamStadiumLinks,
    field: 'stadiumid',
    targetTable: Table.Stadiums,
    targetField: 'stadiumid',
  },
  {
    table: Table.LeagueRefereeLinks,
    field: 'leagueid',
    targetTable: Table.Leagues,
    targetField: 'leagueid',
  },
  {
    table: Table.LeagueRefereeLinks,
    field: 'refereeid',
    targetTable: Table.Referee,
    targetField: 'refereeid',
  },
];

export const addRelationshipWarnings = (
  rowsByTable: ReadonlyMap<Table, RawRow[]>,
  accumulator: SourceValidationAccumulator,
  t3db = false,
): void => {
  const referenceIds = new Map<string, Set<string>>();
  const target = (table: Table, field: string): Set<string> => {
    const key = `${table}:${field}`;
    const cached = referenceIds.get(key);
    if (cached) return cached;
    const values = new Set((rowsByTable.get(table) ?? []).map((row) => String(row[field])));
    referenceIds.set(key, values);
    return values;
  };
  const checkRows = (
    check: (typeof relationshipChecks)[number],
    rows: RawRow[],
    known: Set<string>,
  ): void => {
    for (const [rowIndex, row] of rows.entries()) {
      const value = String(row[check.field]);
      if (known.has(value)) continue;
      accumulator.add({
        severity: 'warning',
        code: 'missing-reference',
        file: tableIssueFile(check.table, t3db),
        field: check.field,
        message: `Referenced ${check.targetTable}.${check.targetField} value does not exist.`,
        group: `${check.targetTable}:${check.targetField}`,
        samples: [
          t3db
            ? { record: rowIndex + 1, value: sampleValue(value) }
            : { line: rowIndex + 2, value: sampleValue(value) },
        ],
      });
    }
  };
  for (const check of relationshipChecks) {
    const rows = rowsByTable.get(check.table);
    const targets = rowsByTable.get(check.targetTable);
    if (!rows || !targets) continue;
    const known = target(check.targetTable, check.targetField);
    checkRows(check, rows, known);
  }
};
