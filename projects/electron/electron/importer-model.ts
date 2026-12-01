import type { FifaDatabase } from 'fifa-t3db' with { 'resolution-mode': 'import' };
import { Position } from 'fifarating';
import { Fifa, Table } from 'fifatables';

import type { DatabaseSourceValidationReport } from '../src/app/core/qdb-contracts';

export const FIFAS = Object.values(Fifa);

export const SUPPORTED_FIFA_VERSIONS = FIFAS.map((fifa) => Number(fifa.slice(4))).sort(
  (left, right) => right - left,
);

export const DATABASE_SCHEMA_VERSION = 3;

export const TABLES = Object.values(Table);

export const EXPECTED_EDITIONS = 227_572;

export const EXPECTED_TEAM_LINKS = 241_640;

export const EXPECTED_TEAM_EDITIONS = 8_907;

export const EXPECTED_LEAGUE_EDITIONS = 560;

export const EXPECTED_REFEREE_EDITIONS = 2_516;

export const EXPECTED_STADIUM_EDITIONS = 1_371;

export const EXPECTED_REFEREE_LEAGUE_LINKS = 3_001;

export const EXPECTED_STADIUM_TEAM_LINKS = 8_890;

export const POSITION_IDS = Object.values(Position);

export type RawRow = Record<string, string | number>;

export type SqlRow = Record<string, string | number | null>;

export type NationCodeValue = string | number | null | undefined;

export interface NationCodeRow {
  nationid?: NationCodeValue;
  isocountrycode?: NationCodeValue;
}

export interface TextImportSource {
  kind?: 'text-folder';
  fifa: Fifa;
  path: string;
}

export interface T3dbImportSource {
  kind: 't3db';
  fifa: Fifa;
  databasePath: string;
  metadataPath: string;
  database: FifaDatabase;
}

export type ImportSource = TextImportSource | T3dbImportSource;

export type ImportSourceIssueCode =
  'version-mismatch' | 'missing-files' | 'header-mismatch' | 'invalid-source';

export interface ImportSourceIssue {
  code: ImportSourceIssueCode;
  message: string;
  files: string[];
  detectedVersion?: number;
}

export interface SourceHeaderInspection {
  detection: 'detected' | 'ambiguous' | 'unknown';
  detectedVersion?: number;
  matchingVersions: number[];
  issue?: ImportSourceIssue;
  diagnostics: string[];
}

export class ImportSourceValidationError extends Error {
  constructor(
    readonly issue: ImportSourceIssue,
    readonly diagnostics: string[],
    readonly report?: DatabaseSourceValidationReport,
  ) {
    super(issue.message);
    this.name = 'ImportSourceValidationError';
  }
}

export interface ImportOptions {
  sources: ImportSource[];
  outputPath: string;
  databaseId?: string;
  databaseName?: string;
  databaseKind?: 'built-in' | 'custom';
  verifyExpectedCounts?: boolean;
  progress?: (message: string) => void;
}

export const fifaForVersion = (version: number): Fifa => {
  const fifa = FIFAS.find((candidate) => Number(candidate.slice(4)) === version);
  if (!fifa) throw new Error(`FIFA ${version} is not supported. Choose FIFA 11–23.`);
  return fifa;
};

export interface ImportSummary {
  sourceFiles: number;
  rawRows: number;
  playerEditions: number;
  teamLinks: number;
  teamEditions: number;
  leagueEditions: number;
  refereeEditions: number;
  stadiumEditions: number;
  refereeLeagueLinks: number;
  stadiumTeamLinks: number;
}

export const isT3dbSource = (source: ImportSource): source is T3dbImportSource =>
  source.kind === 't3db';
