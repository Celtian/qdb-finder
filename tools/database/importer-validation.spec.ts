import type { FifaDatabase, FifaRow } from 'fifa-t3db' with { 'resolution-mode': 'import' };
import { Datatype, type Field, Table } from 'fifatables';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { SourceValidationAccumulator } from '../../projects/electron/electron/importer-field-validation';
import { ImportSourceValidationError } from '../../projects/electron/electron/importer-model';
import {
  decodeFifaText,
  readT3dbTable,
  readTable,
} from '../../projects/electron/electron/importer-table-reader';

const fields: Field[] = [
  { name: 'playerid', order: 0, type: Datatype.Int, default: 0, unique: true },
  { name: 'name', order: 1, type: Datatype.String, default: '' },
  { name: 'rating', order: 2, type: Datatype.Float, default: 0, range: { min: 0, max: 100 } },
];

const databaseWithRows = (rows: readonly FifaRow[]): FifaDatabase => ({
  header: {} as FifaDatabase['header'],
  schema: { name: 'test', shortName: 'test', version: 6, tables: [], indices: [] },
  listTables: () => [],
  readTable: () => ({ rows, info: {} as ReturnType<FifaDatabase['readTable']>['info'] }),
});

describe('importer table validation', () => {
  const directories: string[] = [];
  afterEach(() => directories.splice(0).forEach((path) => rmSync(path, { recursive: true })));

  const textFile = (content: string): string => {
    const directory = mkdtempSync(join(tmpdir(), 'qdb-validation-'));
    directories.push(directory);
    const path = join(directory, 'players.txt');
    writeFileSync(path, Buffer.from(content, 'utf16le'));
    return path;
  };

  it.each([
    [{ name: 'missing', rating: 1 }, 'malformed-row', 'playerid'],
    [{ playerid: 'bad', name: 'invalid ID', rating: 1 }, 'invalid-number', 'playerid'],
    [
      { playerid: Number.MAX_SAFE_INTEGER + 1, name: 'unsafe', rating: 1 },
      'unsafe-integer',
      'playerid',
    ],
    [{ playerid: 1, name: 7, rating: 1 }, 'invalid-number', 'name'],
    [{ playerid: 1, name: 'non-finite', rating: Infinity }, 'invalid-number', 'rating'],
    [{ playerid: 1.5, name: 'fractional', rating: 1 }, 'unsafe-integer', 'playerid'],
  ] as const)('rejects invalid decoded t3db record %j', (row, code, field) => {
    const accumulator = new SourceValidationAccumulator();
    expect(
      readT3dbTable(databaseWithRows([row]), fields, { table: Table.Players, accumulator }),
    ).toEqual([]);
    expect(accumulator.report().issues).toContainEqual(
      expect.objectContaining({ code, field, samples: [expect.objectContaining({ record: 1 })] }),
    );
  });

  it('retains out-of-range values and counts every duplicate record exactly once', () => {
    const row = { playerid: 1, name: 'Example', rating: 101 };
    const accumulator = new SourceValidationAccumulator();
    expect(
      readT3dbTable(databaseWithRows([row, row, row]), fields, {
        table: Table.Players,
        accumulator,
      }),
    ).toHaveLength(3);
    expect(accumulator.report()).toMatchObject({ errorCount: 3, warningCount: 3 });
    expect(accumulator.report().issues).toContainEqual(
      expect.objectContaining({
        code: 'duplicate-value',
        count: 3,
        samples: [
          { record: 1, value: '1' },
          { record: 2, value: '1' },
          { record: 3, value: '1' },
        ],
      }),
    );
  });

  it('rejects invalid decoded data in fail-fast import mode', () => {
    expect(() =>
      readT3dbTable(databaseWithRows([{ playerid: 'invalid' }]), fields, {
        table: Table.Players,
        accumulator: new SourceValidationAccumulator(),
        throwOnErrors: true,
      }),
    ).toThrow(ImportSourceValidationError);
  });

  it.each([false, true])(
    'reports unreadable t3db tables with throwOnErrors=%s',
    (throwOnErrors) => {
      const database = databaseWithRows([]);
      database.readTable = () => {
        throw new Error('Corrupt table');
      };
      const accumulator = new SourceValidationAccumulator();
      const read = () =>
        readT3dbTable(database, fields, { table: Table.Players, accumulator, throwOnErrors });
      if (throwOnErrors) expect(read).toThrow(ImportSourceValidationError);
      else expect(read()).toEqual([]);
      expect(accumulator.report().issues[0]).toMatchObject({
        code: 'malformed-row',
        message: 'Corrupt table',
      });
    },
  );

  it.each(['"unfinished', 'wrong\theader'])('reports invalid text header %j', (header) => {
    const path = textFile(header);
    const accumulator = new SourceValidationAccumulator();
    expect(readTable(path, fields, { table: Table.Players, accumulator })).toEqual([]);
    expect(accumulator.report().valid).toBe(false);
    expect(() =>
      readTable(path, fields, { table: Table.Players, accumulator, throwOnErrors: true }),
    ).toThrow(ImportSourceValidationError);
  });

  it.each(['"unfinished', '1\ttoo few', 'invalid\tName\t1'])(
    'fails without a report accumulator for malformed text row %j',
    (row) => {
      const path = textFile(`playerid\tname\trating\n${row}`);
      expect(() => readTable(path, fields)).toThrow();
    },
  );

  it('collects malformed rows while retaining following valid rows and physical line numbers', () => {
    const path = textFile('playerid\tname\trating\n1\ttoo few\n2\tName\t1\n');
    const accumulator = new SourceValidationAccumulator();
    expect(readTable(path, fields, { table: Table.Players, accumulator })).toEqual([
      { playerid: 2, name: 'Name', rating: 1 },
    ]);
    expect(accumulator.report().issues[0]).toMatchObject({
      code: 'malformed-row',
      samples: [{ line: 2 }],
    });
  });

  it('rejects big-endian and truncated UTF-16 input', () => {
    expect(() => decodeFifaText(Buffer.from([0xfe, 0xff]))).toThrow('UTF-16BE');
    expect(() => decodeFifaText(Buffer.from([0xff]))).toThrow('incomplete code unit');
    expect(decodeFifaText(Buffer.alloc(0))).toBe('');
  });
});
