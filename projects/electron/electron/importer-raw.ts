import { Datatype, type Field, Fifa, Table, fifaTableConfig, sortByOrder } from 'fifatables';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import {
  type ImportSource,
  ImportSourceValidationError,
  type RawRow,
  type T3dbImportSource,
  TABLES,
  type TextImportSource,
  isT3dbSource,
} from './importer-model';
import { rawTableName } from './importer-schema';
import {
  SourceValidationAccumulator,
  addMalformedFileIssue,
  decodeFifaText,
  readT3dbTable,
  readTable,
  validationError,
} from './importer-table-reader';
import { quote } from './importer-values';
import { type DatabaseSync, type SQLInputValue } from './runtime-sqlite';

interface RawTableData {
  fifa: Fifa;
  table: Table;
  fields: Field[];
  data: RawRow[];
  path: string;
  bytes: number;
}

const sqlColumn = (field: Field): string => {
  const types = { [Datatype.String]: 'TEXT', [Datatype.Float]: 'REAL', [Datatype.Int]: 'INTEGER' };
  return `${quote(field.name)} ${types[field.type] ?? 'INTEGER'}`;
};

const sourceFileStat = (path: string): ReturnType<typeof statSync> | undefined => {
  try {
    return statSync(path);
  } catch {
    return undefined;
  }
};

const readValidatedTextTable = (path: string, table: Table, fields: Field[]): RawRow[] => {
  const accumulator = new SourceValidationAccumulator();
  try {
    return readTable(path, fields, { table, accumulator, throwOnErrors: true });
  } catch (error) {
    if (error instanceof ImportSourceValidationError) throw error;
    addMalformedFileIssue(
      accumulator,
      `${table}.txt`,
      error instanceof Error ? error.message : 'The table could not be read.',
    );
    throw validationError(`${table}.txt`, accumulator);
  }
};

class RawTableImporter {
  private files = 0;
  private rows = 0;
  private readonly sourceStatement;
  private readonly missing;

  constructor(private readonly db: DatabaseSync) {
    this.sourceStatement = db.prepare('INSERT INTO import_source VALUES (?, ?, ?, ?, ?)');
    this.missing = db.prepare('INSERT INTO import_missing VALUES (?, ?, ?)');
  }

  import(sources: readonly ImportSource[]): { files: number; rows: number } {
    for (const source of sources) this.importSource(source);
    return { files: this.files, rows: this.rows };
  }

  private importSource(source: ImportSource): void {
    for (const table of TABLES) {
      const fields = [...fifaTableConfig(source.fifa, table)].sort(sortByOrder);
      if (isT3dbSource(source)) this.importT3db(source, table, fields);
      else this.importText(source, table, fields);
    }
  }

  private importT3db(source: T3dbImportSource, table: Table, fields: Field[]): void {
    const version = Number(source.fifa.slice(4));
    const info = source.database.listTables().find(({ name }) => name === table);
    if (!fields.length) {
      this.missing.run(version, table, 'No fifatables definition');
      return;
    }
    if (!info) {
      this.missing.run(version, table, 'Source table is missing');
      return;
    }
    const accumulator = new SourceValidationAccumulator();
    const data = readT3dbTable(source.database, fields, {
      table,
      accumulator,
      throwOnErrors: true,
    });
    this.insertTable({
      fifa: source.fifa,
      table,
      fields,
      data,
      path: `${source.databasePath}#${table}`,
      bytes: info.recordSize * info.recordCount + info.compressedStringLength,
    });
  }

  private importText(source: TextImportSource, table: Table, fields: Field[]): void {
    const path = join(source.path, `${table}.txt`);
    const stat = sourceFileStat(path);
    if (!fields.length) {
      this.recordUndefinedTable(source.fifa, table, path, stat);
      return;
    }
    if (!stat) {
      this.missing.run(Number(source.fifa.slice(4)), table, 'Source file is missing');
      return;
    }
    const data = readValidatedTextTable(path, table, fields);
    this.insertTable({ fifa: source.fifa, table, fields, data, path, bytes: Number(stat.size) });
  }

  private recordUndefinedTable(
    fifa: Fifa,
    table: Table,
    path: string,
    stat: ReturnType<typeof statSync> | undefined,
  ): void {
    const version = Number(fifa.slice(4));
    const lines = stat ? decodeFifaText(readFileSync(path)).split(/\r?\n/).filter(Boolean) : [];
    if (!stat || lines.length > 1) {
      this.missing.run(version, table, 'No fifatables definition');
      return;
    }
    this.sourceStatement.run(version, table, path, 0, stat.size);
    this.missing.run(version, table, 'Header-only source has no fifatables definition');
    this.files += 1;
  }

  private insertTable(source: RawTableData): void {
    const { fifa, table, fields, data } = source;
    const name = quote(rawTableName(fifa, table));
    this.db.exec(`CREATE TABLE ${name} (${fields.map(sqlColumn).join(',')})`);
    const insert = this.db.prepare(
      `INSERT INTO ${name} VALUES (${fields.map(() => '?').join(',')})`,
    );
    this.db.exec('BEGIN');
    try {
      for (const row of data)
        insert.run(...fields.map((field) => row[field.name] as SQLInputValue));
      this.db.exec('COMMIT');
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
    this.sourceStatement.run(Number(fifa.slice(4)), table, source.path, data.length, source.bytes);
    this.files += 1;
    this.rows += data.length;
  }
}

export const importRawTables = (
  db: DatabaseSync,
  sources: readonly ImportSource[],
): { files: number; rows: number } => new RawTableImporter(db).import(sources);
