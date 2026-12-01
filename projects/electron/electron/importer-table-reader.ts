import type { FifaDatabase, FifaRow } from 'fifa-t3db' with { 'resolution-mode': 'import' };
import { Datatype, type Field, Table, sortByOrder } from 'fifatables';
import { readFileSync } from 'node:fs';

import type {
  DatabaseSourceValidationReport,
  DatabaseSourceValidationSample,
} from '../src/app/core/qdb-contracts';
import {
  FieldValidation,
  RowEntry,
  SourceValidationAccumulator,
  TableReadOptions,
  addMalformedFileIssue,
  collectRow,
  numericValue,
  sampleValue,
  validationError,
} from './importer-field-validation';
import { RawRow } from './importer-model';

export const decodeFifaText = (buffer: Buffer): string => {
  if (buffer.length % 2 !== 0) throw new Error('UTF-16LE file has an incomplete code unit.');
  const bom = buffer.length < 2 ? undefined : buffer.readUInt16LE(0);
  if (bom === 0xfeff) return buffer.subarray(2).toString('utf16le');
  if (bom === 0xfffe) throw new Error('UTF-16BE files are not supported.');
  return buffer.toString('utf16le').replace(/^\uFEFF/, '');
};

class TsvLineParser {
  private readonly result: string[] = [];
  private value = '';
  private quoted = false;
  private index = 0;

  constructor(private readonly line: string) {}

  parse(): string[] {
    for (; this.index < this.line.length; this.index += 1) this.consume(this.line[this.index]);
    if (this.quoted) throw new Error('Unclosed quoted field.');
    this.result.push(this.value);
    return this.result;
  }

  private consume(character: string): void {
    if (character === '"') {
      this.consumeQuote();
      return;
    }
    if (character === '\t' && !this.quoted) {
      this.result.push(this.value);
      this.value = '';
      return;
    }
    this.value += character;
  }

  private consumeQuote(): void {
    if (this.quoted && this.line[this.index + 1] === '"') {
      this.value += '"';
      this.index += 1;
    } else this.quoted = !this.quoted;
  }
}

export const parseTsvLine = (line: string): string[] => new TsvLineParser(line).parse();

interface TextReadContext {
  path: string;
  fields: Field[];
  options?: TableReadOptions;
  validation?: FieldValidation;
}

const invalidTextHeader = (context: TextReadContext, message: string): false => {
  const { options } = context;
  if (!options) throw new Error(message);
  const file = `${options.table}.txt`;
  addMalformedFileIssue(options.accumulator, file, message);
  if (options.throwOnErrors) throw validationError(file, options.accumulator);
  return false;
};

const validateTextHeader = (line: string, context: TextReadContext): boolean => {
  let header: string[];
  try {
    header = parseTsvLine(line);
  } catch (error) {
    if (!context.options) throw error;
    return invalidTextHeader(
      context,
      error instanceof Error ? error.message : 'The table header is malformed.',
    );
  }
  const expected = context.fields.map((field) => field.name);
  if (header.length === expected.length && header.every((name, index) => name === expected[index]))
    return true;
  const message = context.options
    ? 'The table header is invalid.'
    : `Header mismatch in ${context.path}.\nExpected: ${expected.join('\t')}\nActual: ${header.join('\t')}`;
  return invalidTextHeader(context, message);
};

const textRowValues = (
  line: string,
  rowIndex: number,
  context: TextReadContext,
): string[] | undefined => {
  let values: string[];
  try {
    values = parseTsvLine(line);
  } catch (error) {
    if (!context.options) throw error;
    addMalformedFileIssue(
      context.options.accumulator,
      `${context.options.table}.txt`,
      error instanceof Error ? error.message : 'The row is malformed.',
      rowIndex + 2,
    );
    return undefined;
  }
  if (values.length === context.fields.length) return values;
  if (!context.options)
    throw new Error(`Column mismatch in ${context.path} at data row ${rowIndex + 1}.`);
  addMalformedFileIssue(
    context.options.accumulator,
    `${context.options.table}.txt`,
    `Expected ${context.fields.length} columns but found ${values.length}.`,
    rowIndex + 2,
  );
  return undefined;
};

const textFieldEntry = (
  field: Field,
  raw: string,
  rowIndex: number,
  context: TextReadContext,
): RowEntry | undefined => {
  const sample = { line: rowIndex + 2, value: sampleValue(raw) };
  let formatted: string | number = raw;
  if (field.type !== Datatype.String) {
    const numeric = numericValue(field, raw);
    if (numeric.code) {
      reportTextNumericError(field, numeric.code, sample, context);
      return undefined;
    }
    formatted = numeric.value as number;
    context.validation?.checkRange(field, formatted, sample);
  }
  context.validation?.checkUnique(field, formatted, sample);
  return [field.name, formatted];
};

const reportTextNumericError = (
  field: Field,
  code: 'invalid-number' | 'unsafe-integer',
  sample: DatabaseSourceValidationSample,
  context: TextReadContext,
): void => {
  const type = field.type === Datatype.Int ? 'integer' : 'number';
  if (!context.options)
    throw new Error(
      `Invalid ${type} in ${context.path} at data row ${sample.line! - 1}, field ${field.name}.`,
    );
  context.options.accumulator.add({
    severity: 'error',
    code,
    file: `${context.options.table}.txt`,
    field: field.name,
    message:
      code === 'unsafe-integer'
        ? 'Integer cannot be represented safely.'
        : `Expected a valid ${type}.`,
    group: code,
    samples: [sample],
  });
};

const readTextRows = (lines: string[], context: TextReadContext): RawRow[] => {
  const rows: RawRow[] = [];
  for (const [rowIndex, line] of lines.entries()) {
    const values = textRowValues(line, rowIndex, context);
    if (!values) continue;
    const row = collectRow(
      context.fields.map((field, index) => textFieldEntry(field, values[index], rowIndex, context)),
    );
    if (row) rows.push(row);
  }
  return rows;
};

const textLines = (path: string): string[] => {
  const lines = decodeFifaText(readFileSync(path)).split(/\r?\n/);
  while (lines.at(-1) === '') lines.pop();
  return lines;
};

const throwTableErrors = (options: TableReadOptions | undefined, file: string): void => {
  if (options?.throwOnErrors && options.accumulator.errorCount)
    throw validationError(file, options.accumulator);
};

export const readTable = (path: string, fields: Field[], options?: TableReadOptions): RawRow[] => {
  const lines = textLines(path);
  if (!lines.length) return [];
  const ordered = [...fields].sort(sortByOrder);
  const context: TextReadContext = {
    path,
    fields: ordered,
    options,
    validation: options ? new FieldValidation(options, `${options.table}.txt`) : undefined,
  };
  if (!validateTextHeader(lines[0], context)) return [];
  const rows = readTextRows(lines.slice(1), context);
  throwTableErrors(options, `${options?.table}.txt`);
  return rows;
};

export const tableIssueFile = (table: Table, t3db: boolean): string =>
  t3db ? `${table} table` : `${table}.txt`;

const t3dbValueIsValid = (field: Field, value: string | number): boolean => {
  if (field.type === Datatype.String) return typeof value === 'string';
  if (typeof value !== 'number' || !Number.isFinite(value)) return false;
  return field.type !== Datatype.Int || Number.isSafeInteger(value);
};

const t3dbValueErrorCode = (
  field: Field,
  value: string | number,
): 'unsafe-integer' | 'invalid-number' => {
  if (field.type !== Datatype.Int || typeof value !== 'number') return 'invalid-number';
  return Number.isSafeInteger(value) ? 'invalid-number' : 'unsafe-integer';
};

const t3dbFieldEntry = (
  field: Field,
  value: string | number | undefined,
  record: number,
  validation: FieldValidation,
): RowEntry | undefined => {
  const { accumulator } = validation.options;
  if (value === undefined) {
    accumulator.add({
      severity: 'error',
      code: 'malformed-row',
      file: validation.file,
      field: field.name,
      message: 'The required field is missing from this record.',
      group: 'missing-field',
      samples: [{ record }],
    });
    return undefined;
  }
  const sample = { record, value: sampleValue(String(value)) };
  if (!t3dbValueIsValid(field, value)) {
    accumulator.add({
      severity: 'error',
      code: t3dbValueErrorCode(field, value),
      file: validation.file,
      field: field.name,
      message:
        field.type === Datatype.String
          ? 'Expected a string value.'
          : `Expected a valid ${field.type === Datatype.Int ? 'integer' : 'number'}.`,
      group: 'invalid-value',
      samples: [sample],
    });
    return undefined;
  }
  validation.checkRange(field, value, sample);
  validation.checkUnique(field, value, sample);
  return [field.name, value];
};

const t3dbSourceRows = (
  database: FifaDatabase,
  validation: FieldValidation,
): readonly FifaRow[] => {
  try {
    return database.readTable(validation.options.table).rows;
  } catch (error) {
    addMalformedFileIssue(
      validation.options.accumulator,
      validation.file,
      error instanceof Error ? error.message : 'The t3db table could not be read.',
    );
    if (validation.options.throwOnErrors)
      throw validationError(validation.file, validation.options.accumulator);
    return [];
  }
};

export const readT3dbTable = (
  database: FifaDatabase,
  fields: Field[],
  options: TableReadOptions,
): RawRow[] => {
  const validation = new FieldValidation(options, tableIssueFile(options.table, true));
  const rows: RawRow[] = [];
  for (const [index, sourceRow] of t3dbSourceRows(database, validation).entries()) {
    const row = collectRow(
      fields.map((field) => t3dbFieldEntry(field, sourceRow[field.name], index + 1, validation)),
    );
    if (row) rows.push(row);
  }
  if (options.throwOnErrors && options.accumulator.errorCount)
    throw validationError(validation.file, options.accumulator);
  return rows;
};

export const validateTableData = (
  path: string,
  table: Table,
  fields: Field[],
): DatabaseSourceValidationReport => {
  const accumulator = new SourceValidationAccumulator();
  try {
    readTable(path, fields, { table, accumulator });
  } catch (error) {
    addMalformedFileIssue(
      accumulator,
      `${table}.txt`,
      error instanceof Error ? error.message : 'The table could not be read.',
    );
  }
  return accumulator.report();
};

export {
  SourceValidationAccumulator,
  addMalformedFileIssue,
  sampleValue,
  validationError,
} from './importer-field-validation';
