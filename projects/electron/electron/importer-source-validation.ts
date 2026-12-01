import type { FifaDatabase, FifaXmlFieldType } from 'fifa-t3db' with {
  'resolution-mode': 'import',
};
import { Datatype, type Field, Fifa, Table, fifaTableConfig, sortByOrder } from 'fifatables';
import { closeSync, openSync, readSync, statSync } from 'node:fs';
import { join } from 'node:path';

import type { DatabaseSourceValidationReport } from '../src/app/core/qdb-contracts';
import {
  FIFAS,
  ImportSource,
  ImportSourceIssue,
  ImportSourceValidationError,
  RawRow,
  SourceHeaderInspection,
  TABLES,
  fifaForVersion,
  isT3dbSource,
} from './importer-model';
import { addRelationshipWarnings } from './importer-relationships';
import {
  SourceValidationAccumulator,
  addMalformedFileIssue,
  decodeFifaText,
  parseTsvLine,
  readT3dbTable,
  readTable,
  tableIssueFile,
} from './importer-table-reader';

export const requiredTables = (fifa: Fifa): Table[] => [
  Table.Players,
  Table.PlayerNames,
  Table.Nations,
  Table.Teams,
  Table.Leagues,
  Table.Referee,
  Table.Stadiums,
  Table.LeagueTeamLinks,
  Table.TeamPlayerLinks,
  Table.TeamStadiumLinks,
  ...(fifa === Fifa.Fifa11 ? [] : [Table.LeagueRefereeLinks]),
];

export const headerEquals = (actual: readonly string[], expected: readonly string[]): boolean =>
  actual.length === expected.length && actual.every((value, index) => value === expected[index]);

export const readHeader = (path: string): string[] => {
  const size = statSync(path).size;
  if (!size) return [];
  const descriptor = openSync(path, 'r');
  try {
    const buffer = Buffer.alloc(Math.min(size, 256 * 1024));
    const bytes = readSync(descriptor, buffer, 0, buffer.length, 0);
    const content = decodeFifaText(buffer.subarray(0, bytes));
    const end = content.search(/\r?\n/);
    if (end < 0 && size > buffer.length)
      throw new Error('Header exceeds the supported 256 KiB limit.');
    const header = end < 0 ? content : content.slice(0, end);
    return header ? parseTsvLine(header) : [];
  } finally {
    closeSync(descriptor);
  }
};

export const expectedHeader = (fifa: Fifa, table: Table): string[] =>
  [...fifaTableConfig(fifa, table)].sort(sortByOrder).map((field) => field.name);

export const compatibleT3dbFieldType = (field: Field, type: FifaXmlFieldType): boolean => {
  if (field.type === Datatype.String) return type === 'DBOFIELDTYPE_STRING';
  if (field.type === Datatype.Float) return type === 'DBOFIELDTYPE_REAL';
  return type === 'DBOFIELDTYPE_INTEGER' || type === 'DBOFIELDTYPE_DATE';
};

export const t3dbTableCompatibility = (
  database: FifaDatabase,
  fifa: Fifa,
  table: Table,
): { missing: string[]; incompatible: string[]; extra: string[] } => {
  const schema = database.schema.tables.find(({ name }) => name === table);
  const expected = fifaTableConfig(fifa, table);
  if (!schema)
    return {
      missing: expected.map(({ name }) => name),
      incompatible: [],
      extra: [],
    };
  const actual = new Map(schema.fields.map((field) => [field.name, field]));
  const expectedNames = new Set(expected.map(({ name }) => name));
  return {
    missing: expected.filter(({ name }) => !actual.has(name)).map(({ name }) => name),
    incompatible: expected
      .filter((field) => {
        const candidate = actual.get(field.name);
        return candidate !== undefined && !compatibleT3dbFieldType(field, candidate.type);
      })
      .map(({ name }) => name),
    extra: schema.fields.filter(({ name }) => !expectedNames.has(name)).map(({ name }) => name),
  };
};

export const versionMatchesT3dbSchema = (database: FifaDatabase, fifa: Fifa): boolean =>
  requiredTables(fifa).every((table) => {
    const compatibility = t3dbTableCompatibility(database, fifa, table);
    return (
      compatibility.missing.length === 0 &&
      compatibility.incompatible.length === 0 &&
      compatibility.extra.length === 0
    );
  });

const versionDetection = (matchingVersions: number[]): SourceHeaderInspection => {
  const detection =
    matchingVersions.length === 1
      ? ('detected' as const)
      : matchingVersions.length > 1
        ? ('ambiguous' as const)
        : ('unknown' as const);
  const detectedVersion = detection === 'detected' ? matchingVersions[0] : undefined;
  return { detection, detectedVersion, matchingVersions, diagnostics: [] };
};

const compatibleT3dbInspection = (
  inspection: SourceHeaderInspection,
  selectedVersion: number,
): SourceHeaderInspection => {
  const { detectedVersion } = inspection;
  if (detectedVersion === undefined || detectedVersion === selectedVersion) return inspection;
  return {
    ...inspection,
    issue: {
      code: 'version-mismatch',
      message: `This t3db schema appears to be FIFA ${detectedVersion}, but FIFA ${selectedVersion} is selected.`,
      files: [],
      detectedVersion,
    },
  };
};

export const inspectT3dbDatabase = (
  database: FifaDatabase,
  selectedVersion?: number,
): SourceHeaderInspection => {
  const matchingVersions = FIFAS.filter((fifa) => versionMatchesT3dbSchema(database, fifa))
    .map((fifa) => Number(fifa.slice(4)))
    .sort((left, right) => right - left);
  const { detection, detectedVersion } = versionDetection(matchingVersions);
  if (selectedVersion === undefined)
    return { detection, detectedVersion, matchingVersions, diagnostics: [] };

  const fifa = fifaForVersion(selectedVersion);
  const requiredT3dbTables = [
    ...requiredTables(fifa),
    ...(fifa === Fifa.Fifa11 ? [] : ['version']),
  ];
  const missingTables = requiredT3dbTables.filter(
    (table) => !database.schema.tables.some(({ name }) => name === table),
  );
  if (missingTables.length)
    return {
      detection,
      detectedVersion,
      matchingVersions,
      issue: {
        code: 'missing-files',
        message: `This t3db database is missing required tables: ${fileSummary(missingTables)}.`,
        files: missingTables.map((table) => `${table} table`),
        detectedVersion,
      },
      diagnostics: missingTables.map((table) => `Missing required t3db table: ${table}`),
    };

  const invalid = requiredTables(fifa).flatMap((table) => {
    const compatibility = t3dbTableCompatibility(database, fifa, table);
    return [
      ...compatibility.missing.map((field) => `${table}.${field} is missing`),
      ...compatibility.incompatible.map((field) => `${table}.${field} has an incompatible type`),
    ];
  });
  if (!invalid.length)
    return compatibleT3dbInspection(versionDetection(matchingVersions), selectedVersion);

  return {
    detection,
    detectedVersion,
    matchingVersions,
    issue: {
      code: detectedVersion === undefined ? 'header-mismatch' : 'version-mismatch',
      message:
        detectedVersion !== undefined
          ? `This t3db schema appears to be FIFA ${detectedVersion}, but FIFA ${selectedVersion} is selected.`
          : `The t3db schema is not compatible with FIFA ${selectedVersion}.`,
      files: [...new Set(invalid.map((entry) => `${entry.split('.')[0]} table`))],
      detectedVersion,
    },
    diagnostics: invalid,
  };
};

export const fileSummary = (files: readonly string[]): string => {
  const visible = files.slice(0, 3);
  const remaining = files.length - visible.length;
  return `${visible.join(', ')}${remaining ? ` and ${remaining} more` : ''}`;
};

export const isFile = (path: string): boolean => {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
};

export const versionMatchesRequiredHeaders = (sourcePath: string, fifa: Fifa): boolean =>
  requiredTables(fifa).every((table) => {
    const path = join(sourcePath, `${table}.txt`);
    if (!isFile(path)) return false;
    try {
      const expected = expectedHeader(fifa, table);
      return expected.length > 0 && headerEquals(readHeader(path), expected);
    } catch {
      return false;
    }
  });

interface HeaderFinding {
  file: string;
  empty: boolean;
  diagnostic: string;
}

const inspectTableHeader = (sourcePath: string, fifa: Fifa, table: Table): HeaderFinding[] => {
  const file = `${table}.txt`;
  const path = join(sourcePath, file);
  const expected = expectedHeader(fifa, table);
  if (!expected.length || !isFile(path)) return [];
  try {
    const actual = readHeader(path);
    if (!actual.length) return [{ file, empty: true, diagnostic: `Empty source header: ${path}` }];
    if (headerEquals(actual, expected)) return [];
    return [
      {
        file,
        empty: false,
        diagnostic: `Header mismatch in ${path}.\nExpected: ${expected.join('\t')}\nActual: ${actual.join('\t')}`,
      },
    ];
  } catch (error) {
    return [
      {
        file,
        empty: false,
        diagnostic: `Could not read source header ${path}: ${error instanceof Error ? error.message : String(error)}`,
      },
    ];
  }
};

const headerIssueMessage = (empty: string[], mismatched: string[], version: number): string => {
  if (!empty.length)
    return `Some table headers do not match FIFA ${version}: ${fileSummary(mismatched)}.`;
  if (!mismatched.length) return `Some table files are empty or unreadable: ${fileSummary(empty)}.`;
  return `Some table files are empty or have invalid FIFA ${version} headers: ${fileSummary([...empty, ...mismatched])}.`;
};

const requiredTextFiles = (fifa: Fifa): string[] => [
  ...requiredTables(fifa).map((table) => `${table}.txt`),
  ...(fifa === Fifa.Fifa11 ? [] : ['version.txt']),
];

const headerIssueCode = (empty: string[], mismatched: string[]): ImportSourceIssue['code'] =>
  empty.length && !mismatched.length ? 'invalid-source' : 'header-mismatch';

export const inspectSourceHeaders = (
  sourcePath: string,
  selectedVersion?: number,
): SourceHeaderInspection => {
  const matchingVersions = FIFAS.filter((fifa) => versionMatchesRequiredHeaders(sourcePath, fifa))
    .map((fifa) => Number(fifa.slice(4)))
    .sort((left, right) => right - left);
  const { detection, detectedVersion } = versionDetection(matchingVersions);
  if (selectedVersion === undefined)
    return { detection, detectedVersion, matchingVersions, diagnostics: [] };

  const fifa = fifaForVersion(selectedVersion);
  const missing = requiredTextFiles(fifa).filter((file) => !isFile(join(sourcePath, file)));
  if (missing.length)
    return {
      detection,
      detectedVersion,
      matchingVersions,
      issue: {
        code: 'missing-files',
        message: `This folder is missing required files: ${fileSummary(missing)}.`,
        files: missing,
        detectedVersion,
      },
      diagnostics: missing.map((file) => `Missing required source file: ${join(sourcePath, file)}`),
    };

  const findings = TABLES.flatMap((table) => inspectTableHeader(sourcePath, fifa, table));
  const empty = findings.filter((finding) => finding.empty).map((finding) => finding.file);
  const mismatched = findings.filter((finding) => !finding.empty).map((finding) => finding.file);
  const diagnostics = findings.map((finding) => finding.diagnostic);
  const invalidFiles = [...empty, ...mismatched];
  if (!invalidFiles.length)
    return { detection, detectedVersion, matchingVersions, diagnostics: [] };
  if (detectedVersion !== undefined && detectedVersion !== selectedVersion)
    return {
      detection,
      detectedVersion,
      matchingVersions,
      issue: {
        code: 'version-mismatch',
        message: `This folder appears to be FIFA ${detectedVersion}, but FIFA ${selectedVersion} is selected.`,
        files: invalidFiles,
        detectedVersion,
      },
      diagnostics,
    };
  return {
    detection,
    detectedVersion,
    matchingVersions,
    issue: {
      code: headerIssueCode(empty, mismatched),
      message: headerIssueMessage(empty, mismatched, selectedVersion),
      files: invalidFiles,
      detectedVersion,
    },
    diagnostics,
  };
};

export const validateSources = (sources: readonly ImportSource[]): void => {
  for (const source of sources) {
    const inspection = isT3dbSource(source)
      ? inspectT3dbDatabase(source.database, Number(source.fifa.slice(4)))
      : inspectSourceHeaders(source.path, Number(source.fifa.slice(4)));
    if (inspection.issue)
      throw new ImportSourceValidationError(inspection.issue, inspection.diagnostics);
  }
};

export const addHeaderInspectionIssue = (
  accumulator: SourceValidationAccumulator,
  issue: ImportSourceIssue,
  fallbackFile = 'Source folder',
): void => {
  const files = issue.files.length ? issue.files : [fallbackFile];
  for (const file of files)
    accumulator.add({
      severity: 'error',
      code: issue.code,
      file,
      message: issue.message,
      group: issue.code,
      samples: [],
    });
};

const readSourceTable = (
  source: ImportSource,
  table: Table,
  accumulator: SourceValidationAccumulator,
): RawRow[] => {
  const t3db = isT3dbSource(source);
  const file = tableIssueFile(table, t3db);
  const fields = [...fifaTableConfig(source.fifa, table)].sort(sortByOrder);
  try {
    return t3db
      ? readT3dbTable(source.database, fields, { table, accumulator })
      : readTable(join(source.path, `${table}.txt`), fields, { table, accumulator });
  } catch (error) {
    addMalformedFileIssue(
      accumulator,
      file,
      error instanceof Error ? error.message : 'The table could not be read.',
    );
  }
  return [];
};

export const validateSourceData = (
  source: ImportSource,
  progress?: (message: string) => void,
): DatabaseSourceValidationReport => {
  const accumulator = new SourceValidationAccumulator();
  const version = Number(source.fifa.slice(4));
  const t3db = isT3dbSource(source);
  const inspection = t3db
    ? inspectT3dbDatabase(source.database, version)
    : inspectSourceHeaders(source.path, version);
  if (inspection.issue) {
    addHeaderInspectionIssue(accumulator, inspection.issue, t3db ? 't3db schema' : 'Source folder');
    return accumulator.report();
  }
  const configuredTables = TABLES.filter((table) => {
    if (fifaTableConfig(source.fifa, table).length === 0) return false;
    return t3db
      ? source.database.schema.tables.some(({ name }) => name === table)
      : isFile(join(source.path, `${table}.txt`));
  });
  const rowsByTable = new Map<Table, RawRow[]>();
  for (const [index, table] of configuredTables.entries()) {
    const file = tableIssueFile(table, t3db);
    progress?.(`Validating ${file} (${index + 1}/${configuredTables.length})…`);
    rowsByTable.set(table, readSourceTable(source, table, accumulator));
  }
  addRelationshipWarnings(rowsByTable, accumulator, t3db);
  return accumulator.report();
};
