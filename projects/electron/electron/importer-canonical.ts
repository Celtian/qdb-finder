import { Attribute, CalculateUtils, Fifa as RatingFifa } from 'fifarating';
import { Fifa, Table } from 'fifatables';

import { CanonicalContext, canonicalContext, tableRows } from './importer-context';
import { ImportSource, POSITION_IDS, SqlRow } from './importer-model';
import { finalizeCanonicalSchema } from './importer-schema';
import {
  ageAt,
  asNumber,
  asText,
  collectNationalityCodes,
  isoDate,
  normalize,
  normalizeGender,
  optionalNumber,
  optionalPositiveNumber,
} from './importer-values';
import type { SQLInputValue } from './runtime-sqlite';
import { DatabaseSync } from './runtime-sqlite';

export const NATIONAL_TEAM_LEAGUE_IDS = new Set([78, 2_136]);

export const positionById = Object.fromEntries(
  POSITION_IDS.map((position, index) => [index, position]),
);

export const ratingFor = (
  fifa: Fifa,
  player: SqlRow,
  overall: number,
  preferred: string,
): { bestPosition: string; bestRating: number; ratings: Record<string, number> } => {
  if (fifa === Fifa.Fifa11)
    return { bestPosition: preferred, bestRating: overall, ratings: { [preferred]: overall } };
  const attributes = Object.fromEntries(
    Object.values(Attribute).map((attribute) => [attribute, asNumber(player[attribute], overall)]),
  ) as Record<Attribute, number>;
  const ratingFifa = fifa as unknown as RatingFifa;
  const ratings = Object.fromEntries(
    POSITION_IDS.map((position) => [
      position,
      Math.round(CalculateUtils.rawOverall(attributes, ratingFifa, position)),
    ]),
  );
  const [bestPosition, bestRating] = Object.entries(ratings).sort((a, b) => b[1] - a[1])[0];
  return { bestPosition, bestRating, ratings };
};

export interface CanonicalCounts {
  players: number;
  links: number;
  teams: number;
  leagues: number;
  referees: number;
  stadiums: number;
  refereeLeagueLinks: number;
  stadiumTeamLinks: number;
}

type InsertStatement = ReturnType<DatabaseSync['prepare']>;

const prepareCanonicalStatements = (db: DatabaseSync) => {
  const playerInsert = db.prepare(
    `INSERT INTO player_edition VALUES (${Array.from({ length: 30 }, () => '?').join(',')})`,
  );
  const linkInsert = db.prepare(
    'INSERT OR IGNORE INTO player_team VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
  );
  const teamInsert = db.prepare(
    `INSERT INTO team_edition VALUES (${Array.from({ length: 19 }, () => '?').join(',')})`,
  );
  const leagueInsert = db.prepare(
    `INSERT INTO league_edition VALUES (${Array.from({ length: 13 }, () => '?').join(',')})`,
  );
  const refereeInsert = db.prepare(
    `INSERT INTO referee_edition VALUES (${Array.from({ length: 22 }, () => '?').join(',')})`,
  );
  const stadiumInsert = db.prepare(
    `INSERT INTO stadium_edition VALUES (${Array.from({ length: 16 }, () => '?').join(',')})`,
  );
  const refereeLeagueInsert = db.prepare(
    'INSERT OR IGNORE INTO referee_league VALUES (?, ?, ?, ?, ?, ?)',
  );
  const stadiumTeamInsert = db.prepare(
    'INSERT OR IGNORE INTO stadium_team VALUES (?, ?, ?, ?, ?, ?)',
  );
  return {
    playerInsert,
    linkInsert,
    teamInsert,
    leagueInsert,
    refereeInsert,
    stadiumInsert,
    refereeLeagueInsert,
    stadiumTeamInsert,
  };
};

const insertLeagues = (context: CanonicalContext, leagueInsert: InsertStatement): number => {
  const { version, nations, nationCodes, leagueRows } = context;
  for (const league of leagueRows) {
    const leagueId = asNumber(league['leagueid']);
    const leagueName = asText(league['leaguename']);
    const countryId = optionalNumber(league['countryid']);
    leagueInsert.run(
      `${version}:${leagueId}`,
      version,
      leagueId,
      normalize(leagueName),
      leagueName,
      countryId,
      countryId === null ? '' : (nations.get(countryId) ?? ''),
      countryId === null ? '' : (nationCodes.get(countryId) ?? ''),
      optionalNumber(league['level']),
      league['iswomencompetition'] === undefined
        ? null
        : Number(Boolean(asNumber(league['iswomencompetition']))),
      0,
      0,
      JSON.stringify(league),
    );
  }
  return leagueRows.length;
};

const insertTeams = (context: CanonicalContext, teamInsert: InsertStatement): number => {
  const {
    version,
    nations,
    nationCodes,
    teamRows,
    leagues,
    leagueRowsById,
    teamLeagues,
    rowTeamNations,
    teamNations,
  } = context;
  for (const team of teamRows) {
    const teamId = asNumber(team['teamid']);
    const teamName = asText(team['teamname']);
    const leagueId = teamLeagues.get(teamId) ?? null;
    const league = leagueId === null ? undefined : leagueRowsById.get(leagueId);
    const leagueName = leagueId === null ? '' : (leagues.get(leagueId) ?? '');
    const rowCountryId = rowTeamNations.get(teamId);
    const linkedCountryId = teamNations.get(teamId);
    const isNational = leagueId !== null && NATIONAL_TEAM_LEAGUE_IDS.has(leagueId);
    const countryId =
      rowCountryId ?? linkedCountryId ?? (league ? optionalNumber(league['countryid']) : null);
    teamInsert.run(
      `${version}:${teamId}`,
      version,
      teamId,
      normalize(teamName),
      teamName,
      leagueId,
      normalize(leagueName),
      leagueName,
      countryId,
      countryId === null ? '' : (nations.get(countryId) ?? ''),
      countryId === null ? '' : (nationCodes.get(countryId) ?? ''),
      Number(isNational),
      0,
      optionalNumber(team['overallrating']),
      optionalNumber(team['attackrating']),
      optionalNumber(team['midfieldrating']),
      optionalNumber(team['defenserating']),
      optionalPositiveNumber(team['foundationyear']),
      JSON.stringify(team),
    );
  }
  return teamRows.length;
};

const insertReferees = (context: CanonicalContext, refereeInsert: InsertStatement): number => {
  const { version, snapshot, nations, nationCodes, refereeRows } = context;
  for (const referee of refereeRows) {
    const refereeId = asNumber(referee['refereeid']);
    const firstName = asText(referee['firstname']);
    const lastName = asText(referee['surname']);
    const refereeName = [firstName, lastName].filter(Boolean).join(' ') || `Referee ${refereeId}`;
    const nationalityId = asNumber(referee['nationalitycode']);
    const nationalityName = nations.get(nationalityId) ?? '';
    const birthDate = isoDate(asNumber(referee['birthdate']));
    refereeInsert.run(
      `${version}:${refereeId}`,
      version,
      refereeId,
      normalize(refereeName),
      refereeName,
      firstName,
      lastName,
      nationalityId,
      normalize(nationalityName),
      nationalityName,
      nationCodes.get(nationalityId) ?? '',
      birthDate,
      snapshot,
      ageAt(birthDate, snapshot),
      normalizeGender(referee['gender']),
      optionalPositiveNumber(referee['height']),
      optionalPositiveNumber(referee['weight']),
      optionalNumber(referee['foulstrictness']),
      optionalNumber(referee['cardstrictness']),
      referee['isreal'] === undefined ? null : Number(Boolean(asNumber(referee['isreal']))),
      0,
      JSON.stringify(referee),
    );
  }
  return refereeRows.length;
};

const insertStadiums = (context: CanonicalContext, stadiumInsert: InsertStatement): number => {
  const { version, nations, nationCodes, stadiumRows } = context;
  for (const stadium of stadiumRows) {
    const stadiumId = asNumber(stadium['stadiumid']);
    const stadiumName = asText(stadium['name']) || `Stadium ${stadiumId}`;
    const countryId = optionalPositiveNumber(stadium['countrycode']);
    stadiumInsert.run(
      `${version}:${stadiumId}`,
      version,
      stadiumId,
      normalize(stadiumName),
      stadiumName,
      countryId,
      countryId === null ? '' : (nations.get(countryId) ?? ''),
      countryId === null ? '' : (nationCodes.get(countryId) ?? ''),
      asNumber(stadium['capacity']),
      optionalPositiveNumber(stadium['yearbuilt']),
      optionalPositiveNumber(stadium['stadiumpitchlength']),
      optionalPositiveNumber(stadium['stadiumpitchwidth']),
      stadium['islicensed'] === undefined ? null : Number(Boolean(asNumber(stadium['islicensed']))),
      stadium['issmallsided'] === undefined
        ? null
        : Number(Boolean(asNumber(stadium['issmallsided']))),
      0,
      JSON.stringify(stadium),
    );
  }
  return stadiumRows.length;
};

const insertRefereeLeagues = (
  context: CanonicalContext,
  refereeLeagueInsert: InsertStatement,
): number => {
  const { db, fifa, version, leagues, leagueIds, refereeRows, refereeIds } = context;
  let count = 0;
  const refereeLeagueRows =
    fifa === Fifa.Fifa11
      ? refereeRows.map((referee) => ({
          refereeid: referee['refereeid'],
          leagueid: referee['leagueid'],
        }))
      : tableRows(db, fifa, Table.LeagueRefereeLinks);
  for (const link of refereeLeagueRows) {
    const refereeId = asNumber(link['refereeid']);
    const leagueId = asNumber(link['leagueid']);
    if (!refereeIds.has(refereeId) || !leagueIds.has(leagueId)) continue;
    const result = refereeLeagueInsert.run(
      `${version}:${refereeId}`,
      version,
      refereeId,
      leagueId,
      normalize(leagues.get(leagueId) ?? ''),
      leagues.get(leagueId) ?? '',
    );
    count += Number(result.changes);
  }
  return count;
};

const insertStadiumTeams = (
  context: CanonicalContext,
  stadiumTeamInsert: InsertStatement,
): number => {
  const { db, fifa, version, teams, teamIds, stadiumIds } = context;
  let count = 0;
  for (const link of tableRows(db, fifa, Table.TeamStadiumLinks)) {
    const stadiumId = asNumber(link['stadiumid']);
    const teamId = asNumber(link['teamid']);
    if (!stadiumIds.has(stadiumId) || !teamIds.has(teamId)) continue;
    const result = stadiumTeamInsert.run(
      `${version}:${stadiumId}`,
      version,
      stadiumId,
      teamId,
      normalize(teams.get(teamId) ?? ''),
      teams.get(teamId) ?? '',
    );
    count += Number(result.changes);
  }
  return count;
};

const playerValues = (player: SqlRow, context: CanonicalContext): SQLInputValue[] => {
  const { fifa, version, snapshot, names, nations, nationCodes } = context;
  const playerId = asNumber(player['playerid']);
  const key = `${version}:${playerId}`;
  const first = names.get(asNumber(player['firstnameid'])) ?? '';
  const last = names.get(asNumber(player['lastnameid'])) ?? '';
  const common = names.get(asNumber(player['commonnameid'])) ?? '';
  const jersey = names.get(asNumber(player['playerjerseynameid'])) ?? '';
  const display =
    common || [first, last].filter(Boolean).join(' ') || jersey || `Player ${playerId}`;
  const positionIds = [1, 2, 3, 4].map((index) =>
    asNumber(player[`preferredposition${index}`], -1),
  );
  const positions = [...new Set(positionIds.map((id) => positionById[id]).filter(Boolean))];
  const preferred = positions[0] ?? 'Unknown';
  const overall = asNumber(player['overallrating']);
  const potential = asNumber(player['potential'], overall);
  const nationalityId = asNumber(player['nationality']);
  const nationality = nations.get(nationalityId) ?? '';
  const nationalityCode = nationCodes.get(nationalityId) ?? '';
  const birthDate = isoDate(asNumber(player['birthdate']));
  const attributes = Object.fromEntries(
    Object.values(Attribute).map((attribute) => [attribute, asNumber(player[attribute], overall)]),
  );
  const rating = ratingFor(fifa, player, overall, preferred);
  return [
    key,
    version,
    playerId,
    display,
    first,
    last,
    common,
    jersey,
    [first, last, common, jersey].filter(Boolean).join(' '),
    nationalityId,
    nationalityCode,
    normalize(nationality),
    nationality,
    birthDate,
    snapshot,
    ageAt(birthDate, snapshot),
    normalizeGender(player['gender']),
    positions.join('|'),
    overall,
    potential,
    rating.bestPosition,
    rating.bestRating,
    player['height'] ?? null,
    player['weight'] ?? null,
    asText(player['preferredfoot']),
    asText(player['attackingworkrate']),
    asText(player['defensiveworkrate']),
    JSON.stringify(attributes),
    JSON.stringify(rating.ratings),
    JSON.stringify(player),
  ];
};

const insertPlayerMemberships = (
  playerId: number,
  context: CanonicalContext,
  linkInsert: InsertStatement,
): number => {
  const { version, teams, leagues, teamLeagues, memberships } = context;
  const key = `${context.version}:${playerId}`;
  let count = 0;
  for (const membership of memberships.get(playerId) ?? []) {
    const teamId = asNumber(membership['teamid']);
    const teamName = teams.get(teamId) ?? '';
    const leagueId = teamLeagues.get(teamId) ?? null;
    const leagueName = leagueId === null ? '' : (leagues.get(leagueId) ?? '');
    const result = linkInsert.run(
      key,
      version,
      playerId,
      teamId,
      normalize(teamName),
      teamName,
      leagueId,
      normalize(leagueName),
      leagueName,
      positionById[asNumber(membership['position'])] ?? asText(membership['position']),
      membership['jerseynumber'] ?? null,
    );
    count += Number(result.changes);
  }
  return count;
};

const insertCanonicalEdition = (
  context: CanonicalContext,
  statements: ReturnType<typeof prepareCanonicalStatements>,
): CanonicalCounts => {
  const { db, fifa } = context;
  db.exec('BEGIN');
  try {
    const leagues = insertLeagues(context, statements.leagueInsert);
    const teams = insertTeams(context, statements.teamInsert);
    const referees = insertReferees(context, statements.refereeInsert);
    const stadiums = insertStadiums(context, statements.stadiumInsert);
    const refereeLeagueLinks = insertRefereeLeagues(context, statements.refereeLeagueInsert);
    const stadiumTeamLinks = insertStadiumTeams(context, statements.stadiumTeamInsert);
    let players = 0;
    let links = 0;
    for (const player of tableRows(db, fifa, Table.Players)) {
      statements.playerInsert.run(...playerValues(player, context));
      players += 1;
      links += insertPlayerMemberships(
        asNumber(player['playerid']),
        context,
        statements.linkInsert,
      );
    }
    db.exec('COMMIT');
    return {
      players,
      links,
      teams,
      leagues,
      referees,
      stadiums,
      refereeLeagueLinks,
      stadiumTeamLinks,
    };
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
};

export const buildCanonical = (
  db: DatabaseSync,
  sources: readonly ImportSource[],
): CanonicalCounts => {
  const statements = prepareCanonicalStatements(db);
  const nationalityCodeFallback = collectNationalityCodes(
    sources
      .filter(({ fifa }) => Number(fifa.slice(4)) >= 16)
      .flatMap(({ fifa }) => tableRows(db, fifa, Table.Nations)),
  );
  const counts: CanonicalCounts = {
    players: 0,
    links: 0,
    teams: 0,
    leagues: 0,
    referees: 0,
    stadiums: 0,
    refereeLeagueLinks: 0,
    stadiumTeamLinks: 0,
  };
  for (const source of sources) {
    const result = insertCanonicalEdition(
      canonicalContext(db, source, nationalityCodeFallback),
      statements,
    );
    for (const key of Object.keys(counts) as (keyof CanonicalCounts)[]) counts[key] += result[key];
  }
  finalizeCanonicalSchema(db);
  return counts;
};
