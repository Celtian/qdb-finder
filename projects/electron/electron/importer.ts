import { mkdirSync, unlinkSync } from 'node:fs';
import { dirname } from 'node:path';

import { buildCanonical } from './importer-canonical';
import {
  DATABASE_SCHEMA_VERSION,
  EXPECTED_EDITIONS,
  EXPECTED_LEAGUE_EDITIONS,
  EXPECTED_REFEREE_EDITIONS,
  EXPECTED_REFEREE_LEAGUE_LINKS,
  EXPECTED_STADIUM_EDITIONS,
  EXPECTED_STADIUM_TEAM_LINKS,
  EXPECTED_TEAM_EDITIONS,
  EXPECTED_TEAM_LINKS,
  ImportOptions,
  ImportSummary,
  SqlRow,
} from './importer-model';
import { importRawTables } from './importer-raw';
import { createSchema } from './importer-schema';
import { validateSources } from './importer-source-validation';
import { DatabaseSync, closeDatabase } from './runtime-sqlite';

export { sourceSnapshotDate } from './importer-context';
export {
  DATABASE_SCHEMA_VERSION,
  EXPECTED_EDITIONS,
  EXPECTED_LEAGUE_EDITIONS,
  EXPECTED_REFEREE_EDITIONS,
  EXPECTED_REFEREE_LEAGUE_LINKS,
  EXPECTED_STADIUM_EDITIONS,
  EXPECTED_STADIUM_TEAM_LINKS,
  EXPECTED_TEAM_EDITIONS,
  EXPECTED_TEAM_LINKS,
  FIFAS,
  ImportSourceValidationError,
  POSITION_IDS,
  SUPPORTED_FIFA_VERSIONS,
  TABLES,
  fifaForVersion,
} from './importer-model';
export type {
  ImportOptions,
  ImportSource,
  ImportSourceIssue,
  ImportSourceIssueCode,
  ImportSummary,
  NationCodeRow,
  SourceHeaderInspection,
  T3dbImportSource,
  TextImportSource,
} from './importer-model';
export {
  inspectSourceHeaders,
  inspectT3dbDatabase,
  validateSourceData,
} from './importer-source-validation';
export {
  decodeFifaText,
  parseTsvLine,
  readTable,
  validateTableData,
} from './importer-table-reader';
export {
  collectNationalityCodes,
  normalizeGender,
  resolveNationalityCode,
} from './importer-values';

const runPhase = <T>(label: string, progress: ImportOptions['progress'], action: () => T): T => {
  progress?.(`[db:build] ${label}...`);
  const startedAt = Date.now();
  try {
    const result = action();
    progress?.(
      `[db:build] ${label} completed in ${((Date.now() - startedAt) / 1_000).toFixed(2)}s.`,
    );
    return result;
  } catch (error) {
    progress?.(
      `[db:build] ${label} failed after ${((Date.now() - startedAt) / 1_000).toFixed(2)}s.`,
    );
    throw error;
  }
};

interface BuildCounts {
  raw: ReturnType<typeof importRawTables>;
  canonical: ReturnType<typeof buildCanonical>;
}

const writeMetadata = (db: DatabaseSync, options: ImportOptions, counts: BuildCounts): void => {
  const { raw, canonical } = counts;
  const metadata = db.prepare('INSERT INTO metadata VALUES (?, ?)');
  const values = {
    database_id: options.databaseId ?? 'built-in',
    database_name: options.databaseName ?? 'Built-in FIFA 11–23',
    database_kind: options.databaseKind ?? 'built-in',
    schema_version: DATABASE_SCHEMA_VERSION,
    generated_at: new Date().toISOString(),
    versions: options.sources
      .map(({ fifa }) => Number(fifa.slice(4)))
      .sort((left, right) => left - right)
      .join(','),
    source_files: raw.files,
    raw_rows: raw.rows,
    player_editions: canonical.players,
    team_editions: canonical.teams,
    league_editions: canonical.leagues,
    referee_editions: canonical.referees,
    stadium_editions: canonical.stadiums,
    referee_league_links: canonical.refereeLeagueLinks,
    stadium_team_links: canonical.stadiumTeamLinks,
    team_player_links: canonical.links,
  };
  for (const [key, value] of Object.entries(values)) metadata.run(key, String(value));
};

const importSummary = ({ raw, canonical }: BuildCounts): ImportSummary => {
  return {
    sourceFiles: raw.files,
    rawRows: raw.rows,
    playerEditions: canonical.players,
    teamLinks: canonical.links,
    teamEditions: canonical.teams,
    leagueEditions: canonical.leagues,
    refereeEditions: canonical.referees,
    stadiumEditions: canonical.stadiums,
    refereeLeagueLinks: canonical.refereeLeagueLinks,
    stadiumTeamLinks: canonical.stadiumTeamLinks,
  };
};

const validateCanonicalCounts = (canonical: ReturnType<typeof buildCanonical>): void => {
  const expected: ReturnType<typeof buildCanonical> = {
    players: EXPECTED_EDITIONS,
    links: EXPECTED_TEAM_LINKS,
    teams: EXPECTED_TEAM_EDITIONS,
    leagues: EXPECTED_LEAGUE_EDITIONS,
    referees: EXPECTED_REFEREE_EDITIONS,
    stadiums: EXPECTED_STADIUM_EDITIONS,
    refereeLeagueLinks: EXPECTED_REFEREE_LEAGUE_LINKS,
    stadiumTeamLinks: EXPECTED_STADIUM_TEAM_LINKS,
  };
  const valid = (Object.keys(expected) as (keyof typeof expected)[]).every(
    (key) => canonical[key] === expected[key],
  );
  if (!valid)
    throw new Error(
      `Unexpected canonical counts: ${canonical.players} players, ${canonical.teams} teams, ${canonical.leagues} leagues, ${canonical.referees} referees, ${canonical.stadiums} stadiums, ${canonical.links} player-team links, ${canonical.refereeLeagueLinks} referee-league links, ${canonical.stadiumTeamLinks} stadium-team links.`,
    );
};

const validateDatabase = (
  db: DatabaseSync,
  options: ImportOptions,
  canonical: ReturnType<typeof buildCanonical>,
): void => {
  const integrity = db.prepare('PRAGMA integrity_check').get() as SqlRow;
  if (integrity['integrity_check'] !== 'ok')
    throw new Error(`SQLite integrity check failed: ${integrity['integrity_check']}`);
  const foreignKeys = db.prepare('PRAGMA foreign_key_check').all();
  if (foreignKeys.length)
    throw new Error(`SQLite foreign key check found ${foreignKeys.length} errors.`);
  if (options.verifyExpectedCounts !== false) validateCanonicalCounts(canonical);
};

const finalizeDatabase = (path: string): void => {
  const optimizer = new DatabaseSync(path);
  try {
    optimizer.exec("INSERT INTO player_search(player_search) VALUES('optimize')");
    optimizer.exec('ANALYZE');
  } finally {
    closeDatabase(optimizer);
  }

  const finalizer = new DatabaseSync(path);
  try {
    finalizer.exec('PRAGMA wal_checkpoint(TRUNCATE)');
    finalizer.exec('PRAGMA journal_mode = DELETE');
    const journalMode = finalizer.prepare('PRAGMA journal_mode').get()?.['journal_mode'];
    if (journalMode !== 'delete') {
      throw new Error(`Failed to finalize SQLite journal mode: ${String(journalMode)}`);
    }
    finalizer.exec('VACUUM');
  } finally {
    closeDatabase(finalizer);
  }
};

const prepareOutput = (path: string): void => {
  mkdirSync(dirname(path), { recursive: true });
  for (const file of [path, `${path}-shm`, `${path}-wal`]) {
    try {
      unlinkSync(file);
    } catch {
      /* a clean output is optional */
    }
  }
};

const validateImportOptions = (options: ImportOptions): void => {
  if (!options.sources.length) throw new Error('At least one FIFA source is required.');
  const uniqueVersions = new Set(options.sources.map(({ fifa }) => fifa));
  if (uniqueVersions.size !== options.sources.length)
    throw new Error('Each FIFA version can only be imported once per database.');
};

export const buildDatabase = (options: ImportOptions): ImportSummary => {
  validateImportOptions(options);
  runPhase('Validating source folders', options.progress, () => validateSources(options.sources));
  prepareOutput(options.outputPath);
  const db = new DatabaseSync(options.outputPath);
  let summary: ImportSummary;
  try {
    runPhase('Creating schema', options.progress, () => createSchema(db));
    const raw = runPhase('Importing source tables', options.progress, () =>
      importRawTables(db, options.sources),
    );
    const canonical = runPhase('Building canonical data and indexes', options.progress, () =>
      buildCanonical(db, options.sources),
    );
    runPhase('Writing metadata', options.progress, () =>
      writeMetadata(db, options, { raw, canonical }),
    );
    runPhase('Validating database', options.progress, () =>
      validateDatabase(db, options, canonical),
    );
    summary = importSummary({ raw, canonical });
  } finally {
    closeDatabase(db);
  }
  runPhase('Optimizing search data and vacuuming', options.progress, () =>
    finalizeDatabase(options.outputPath),
  );
  return summary;
};
