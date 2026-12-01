import { Datatype, type Field, Table } from 'fifatables';

import type {
  DatabaseSourceValidationIssue,
  DatabaseSourceValidationIssueCode,
  DatabaseSourceValidationReport,
  DatabaseSourceValidationSample,
  DatabaseSourceValidationSeverity,
} from '../src/app/core/qdb-contracts';
import { ImportSourceValidationError, RawRow } from './importer-model';

export interface ValidationOccurrence {
  severity: DatabaseSourceValidationSeverity;
  code: DatabaseSourceValidationIssueCode;
  file: string;
  field?: string;
  message: string;
  group: string;
  samples: DatabaseSourceValidationSample[];
  count?: number;
}

export interface MutableValidationIssue extends DatabaseSourceValidationIssue {
  key: string;
}

export interface TableReadOptions {
  table: Table;
  accumulator: SourceValidationAccumulator;
  throwOnErrors?: boolean;
}

export const VALIDATION_SAMPLE_LIMIT = 5;

export const VALIDATION_GROUP_LIMIT_PER_SEVERITY = 100;

export const SAMPLE_VALUE_LIMIT = 120;

export const canonicalIdentityFields = new Map<Table, string>([
  [Table.Players, 'playerid'],
  [Table.PlayerNames, 'nameid'],
  [Table.Nations, 'nationid'],
  [Table.Teams, 'teamid'],
  [Table.Leagues, 'leagueid'],
  [Table.Referee, 'refereeid'],
  [Table.Stadiums, 'stadiumid'],
]);

export const sampleValue = (value: string): string =>
  value.length <= SAMPLE_VALUE_LIMIT ? value : `${value.slice(0, SAMPLE_VALUE_LIMIT - 1)}…`;

export class SourceValidationAccumulator {
  private readonly issues = new Map<string, MutableValidationIssue>();
  private errors = 0;
  private warnings = 0;

  add(occurrence: ValidationOccurrence): void {
    const key = [
      occurrence.severity,
      occurrence.code,
      occurrence.file,
      occurrence.field ?? '',
      occurrence.group,
    ].join('\u0000');
    const increment = occurrence.count ?? 1;
    if (occurrence.severity === 'error') this.errors += increment;
    else this.warnings += increment;
    const current = this.issues.get(key);
    if (current) {
      current.count += increment;
      for (const sample of occurrence.samples)
        if (
          current.samples.length < VALIDATION_SAMPLE_LIMIT &&
          !current.samples.some(
            (candidate) =>
              candidate.line === sample.line &&
              candidate.record === sample.record &&
              candidate.value === sample.value,
          )
        )
          current.samples.push(sample);
      return;
    }
    this.issues.set(key, {
      key,
      severity: occurrence.severity,
      code: occurrence.code,
      file: occurrence.file,
      field: occurrence.field,
      message: occurrence.message,
      count: increment,
      samples: occurrence.samples.slice(0, VALIDATION_SAMPLE_LIMIT),
    });
  }

  get errorCount(): number {
    return this.errors;
  }

  report(): DatabaseSourceValidationReport {
    const all = [...this.issues.values()];
    const visible = (severity: DatabaseSourceValidationSeverity): MutableValidationIssue[] =>
      all
        .filter((issue) => issue.severity === severity)
        .slice(0, VALIDATION_GROUP_LIMIT_PER_SEVERITY);
    const selected = [...visible('error'), ...visible('warning')];
    return {
      valid: this.errors === 0,
      errorCount: this.errors,
      warningCount: this.warnings,
      issues: selected.map((issue) => ({
        severity: issue.severity,
        code: issue.code,
        file: issue.file,
        field: issue.field,
        message: issue.message,
        count: issue.count,
        samples: issue.samples,
      })),
      omittedIssueGroups: all.length - selected.length,
    };
  }
}

export const numericValue = (
  field: Field,
  raw: string,
): { value?: number; code?: 'invalid-number' | 'unsafe-integer' } => {
  const normalized = field.type === Datatype.Float ? raw.replace(',', '.') : raw;
  const syntax =
    field.type === Datatype.Int
      ? /^[+-]?\d+$/.test(normalized)
      : /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized);
  if (!syntax) return { code: 'invalid-number' };
  const value = Number(normalized);
  if (!Number.isFinite(value)) return { code: 'invalid-number' };
  if (field.type === Datatype.Int && !Number.isSafeInteger(value))
    return { code: 'unsafe-integer' };
  return { value };
};

export const validationError = (
  file: string,
  accumulator: SourceValidationAccumulator,
): ImportSourceValidationError => {
  const report = accumulator.report();
  return new ImportSourceValidationError(
    {
      code: 'invalid-source',
      message: 'Source data is corrupted and cannot be imported.',
      files: [file],
    },
    report.issues.map(
      (issue) =>
        `${issue.file}${issue.field ? `:${issue.field}` : ''}: ${issue.message} (${issue.count})`,
    ),
    report,
  );
};

export const addMalformedFileIssue = (
  accumulator: SourceValidationAccumulator,
  file: string,
  message: string,
  line = 1,
): void =>
  accumulator.add({
    severity: 'error',
    code: 'malformed-row',
    file,
    message,
    group: message,
    samples: [{ line }],
  });

export interface SeenValue {
  sample: DatabaseSourceValidationSample;
  reported: boolean;
}

export type RowEntry = [string, string | number];

export class FieldValidation {
  private readonly seen = new Map<string, Map<string, SeenValue>>();

  constructor(
    readonly options: TableReadOptions,
    readonly file: string,
  ) {}

  checkRange(field: Field, value: string | number, sample: DatabaseSourceValidationSample): void {
    if (typeof value !== 'number' || !field.range) return;
    if (value >= field.range.min && value <= field.range.max) return;
    this.options.accumulator.add({
      severity: 'warning',
      code: 'out-of-range',
      file: this.file,
      field: field.name,
      message: `Value is outside the published range ${field.range.min}–${field.range.max}.`,
      group: `${field.range.min}:${field.range.max}`,
      samples: [sample],
    });
  }

  checkUnique(field: Field, value: string | number, sample: DatabaseSourceValidationSample): void {
    if (!field.unique) return;
    const values = this.seen.get(field.name) ?? new Map<string, SeenValue>();
    this.seen.set(field.name, values);
    const key = String(value);
    const previous = values.get(key);
    if (!previous) {
      values.set(key, { sample, reported: false });
      return;
    }
    this.addDuplicate(field, key, previous, sample);
    previous.reported = true;
  }

  private addDuplicate(
    field: Field,
    key: string,
    previous: SeenValue,
    sample: DatabaseSourceValidationSample,
  ): void {
    const critical = canonicalIdentityFields.get(this.options.table) === field.name;
    this.options.accumulator.add({
      severity: critical ? 'error' : 'warning',
      code: 'duplicate-value',
      file: this.file,
      field: field.name,
      message: critical
        ? `Canonical identifier ${sampleValue(key)} occurs more than once.`
        : `Value ${sampleValue(key)} occurs more than once in a field declared unique.`,
      group: key,
      count: previous.reported ? 1 : 2,
      samples: [...(previous.reported ? [] : [previous.sample]), sample],
    });
  }
}

export const collectRow = (entries: (RowEntry | undefined)[]): RawRow | undefined =>
  entries.every((entry) => entry !== undefined)
    ? Object.fromEntries(entries as RowEntry[])
    : undefined;
