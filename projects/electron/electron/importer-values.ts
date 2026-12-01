import { registerFifaDatePrototype } from 'fifadate';

import { NationCodeRow, NationCodeValue } from './importer-model';

declare global {
  interface DateConstructor {
    fromFifaDate(value: number): Date;
  }
}

registerFifaDatePrototype();

export const quote = (value: string): string => `"${value.replaceAll('"', '""')}"`;

export const normalize = (value: string): string =>
  value.normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase('en').trim();

export const asNumber = (value: string | number | null | undefined, fallback = 0): number =>
  Number(value ?? fallback);

export const asText = (value: string | number | null | undefined): string =>
  String(value ?? '').trim();

export const optionalNumber = (value: string | number | null | undefined): number | null =>
  value === undefined || value === null ? null : Number(value);

export const optionalPositiveNumber = (
  value: string | number | null | undefined,
): number | null => {
  const number = optionalNumber(value);
  return number && number > 0 ? number : null;
};

export const normalizeGender = (value: string | number | null | undefined): 0 | 1 =>
  asNumber(value) === 1 ? 1 : 0;

export const nationalityCodeOverrides = new Map<number, string>([
  [14, 'gb-eng'],
  [35, 'gb-nir'],
  [42, 'gb-sct'],
  [50, 'gb-wls'],
  [219, 'xk'],
]);

export const staticNationalityCodes = new Map<number, string>(
  Object.entries({
    1: 'al',
    2: 'ad',
    3: 'am',
    4: 'at',
    5: 'az',
    6: 'by',
    7: 'be',
    8: 'ba',
    9: 'bg',
    10: 'hr',
    11: 'cy',
    12: 'cz',
    13: 'dk',
    14: 'gb-eng',
    15: 'me',
    16: 'fo',
    17: 'fi',
    18: 'fr',
    19: 'mk',
    20: 'ge',
    21: 'de',
    22: 'gr',
    23: 'hu',
    24: 'is',
    25: 'ie',
    26: 'il',
    27: 'it',
    28: 'lv',
    29: 'li',
    30: 'lt',
    31: 'lu',
    32: 'mt',
    33: 'md',
    34: 'nl',
    35: 'gb-nir',
    36: 'no',
    37: 'pl',
    38: 'pt',
    39: 'ro',
    40: 'ru',
    41: 'sm',
    42: 'gb-sct',
    43: 'sk',
    44: 'si',
    45: 'es',
    46: 'se',
    47: 'ch',
    48: 'tr',
    49: 'ua',
    50: 'gb-wls',
    51: 'rs',
    52: 'ar',
    53: 'bo',
    54: 'br',
    55: 'cl',
    56: 'co',
    57: 'ec',
    58: 'py',
    59: 'pe',
    60: 'uy',
    61: 've',
    62: 'ai',
    63: 'ag',
    64: 'aw',
    66: 'bb',
    67: 'bz',
    68: 'bm',
    70: 'ca',
    72: 'cr',
    73: 'cu',
    74: 'dm',
    76: 'sv',
    77: 'gd',
    78: 'gt',
    79: 'gy',
    80: 'ht',
    81: 'hn',
    82: 'jm',
    83: 'mx',
    84: 'ms',
    85: 'an',
    86: 'ni',
    87: 'pa',
    88: 'pr',
    89: 'kn',
    90: 'lc',
    91: 'vc',
    92: 'sr',
    93: 'tt',
    94: 'tc',
    95: 'us',
    96: 'vi',
    97: 'dz',
    98: 'ao',
    99: 'bj',
    100: 'bw',
    101: 'bf',
    102: 'bi',
    103: 'cm',
    104: 'cv',
    105: 'cf',
    106: 'td',
    107: 'cg',
    108: 'ci',
    110: 'cd',
    111: 'eg',
    112: 'gq',
    113: 'er',
    114: 'et',
    115: 'ga',
    116: 'gm',
    117: 'gh',
    118: 'gn',
    119: 'gw',
    120: 'ke',
    122: 'lr',
    123: 'ly',
    124: 'mg',
    125: 'mw',
    126: 'ml',
    127: 'mr',
    128: 'mu',
    129: 'ma',
    130: 'mz',
    131: 'na',
    132: 'ne',
    133: 'ng',
    134: 'rw',
    135: 'st',
    136: 'sn',
    137: 'sc',
    138: 'sl',
    139: 'so',
    140: 'za',
    141: 'sd',
    142: 'sz',
    143: 'tz',
    144: 'tg',
    145: 'tn',
    146: 'ug',
    147: 'zm',
    148: 'zw',
    149: 'af',
    150: 'bh',
    151: 'bd',
    152: 'bt',
    153: 'bn',
    154: 'kh',
    155: 'cn',
    157: 'gu',
    158: 'hk',
    159: 'in',
    160: 'id',
    161: 'ir',
    162: 'iq',
    163: 'jp',
    164: 'jo',
    165: 'kz',
    166: 'kp',
    167: 'kr',
    168: 'kw',
    169: 'kg',
    170: 'la',
    171: 'lb',
    172: 'mo',
    173: 'my',
    174: 'mv',
    175: 'mn',
    176: 'mm',
    177: 'np',
    178: 'om',
    179: 'pk',
    180: 'ps',
    181: 'ph',
    182: 'qa',
    183: 'sa',
    184: 'sg',
    185: 'lk',
    186: 'sy',
    187: 'tj',
    188: 'th',
    189: 'tm',
    190: 'ae',
    191: 'uz',
    192: 'vn',
    193: 'ye',
    195: 'au',
    196: 'ck',
    197: 'fj',
    198: 'nz',
    199: 'pg',
    201: 'sb',
    203: 'to',
    205: 'gi',
    207: 'do',
    208: 'ee',
    212: 'tl',
    213: 'tw',
    214: 'km',
    215: 'nc',
    218: 'ss',
    219: 'xk',
  }).map(([id, code]) => [Number(id), code]),
);

export const collectNationalityCodes = (
  rows: readonly NationCodeRow[],
): ReadonlyMap<number, string> => {
  const codes = new Map<number, string>();
  for (const row of rows) {
    const nationId = asNumber(row.nationid);
    const code = asText(row.isocountrycode).toLocaleLowerCase('en');
    if (nationId !== 0 && code) codes.set(nationId, code);
  }
  return codes;
};

export const resolveNationalityCode = (
  nationId: number,
  sourceCode: NationCodeValue,
  fallbackCodes: ReadonlyMap<number, string>,
): string => {
  if (nationId === 0) return '';
  const override = nationalityCodeOverrides.get(nationId);
  if (override) return override;
  const normalizedSource = asText(sourceCode).toLocaleLowerCase('en');
  return (
    normalizedSource || fallbackCodes.get(nationId) || staticNationalityCodes.get(nationId) || ''
  );
};

export const isoDate = (value: string | number): string | null => {
  if (!Number(value)) return null;
  const date = Date.fromFifaDate(Number(value));
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
};

export const ageAt = (birth: string | null, snapshot: string): number | null => {
  if (!birth) return null;
  const born = new Date(`${birth}T00:00:00Z`);
  const at = new Date(`${snapshot}T00:00:00Z`);
  let age = at.getUTCFullYear() - born.getUTCFullYear();
  if (
    at.getUTCMonth() < born.getUTCMonth() ||
    (at.getUTCMonth() === born.getUTCMonth() && at.getUTCDate() < born.getUTCDate())
  )
    age -= 1;
  return age;
};
