import { Fifa, Table } from 'fifatables';

import { DATABASE_SCHEMA_VERSION } from './importer-model';
import { DatabaseSync } from './runtime-sqlite';

export const createSchema = (db: DatabaseSync): void =>
  db.exec(`
  PRAGMA user_version = ${DATABASE_SCHEMA_VERSION};
  PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; PRAGMA foreign_keys = ON;
  CREATE TABLE metadata (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  CREATE TABLE import_source (version INTEGER NOT NULL, table_name TEXT NOT NULL, source_file TEXT NOT NULL,
    row_count INTEGER NOT NULL, bytes INTEGER NOT NULL, PRIMARY KEY(version, table_name));
  CREATE TABLE import_missing (version INTEGER NOT NULL, table_name TEXT NOT NULL, reason TEXT NOT NULL,
    PRIMARY KEY(version, table_name));
  CREATE TABLE player_edition (
    key TEXT PRIMARY KEY, version INTEGER NOT NULL, player_id INTEGER NOT NULL,
    display_name TEXT NOT NULL, first_name TEXT NOT NULL, last_name TEXT NOT NULL,
    common_name TEXT NOT NULL, jersey_name TEXT NOT NULL, aliases TEXT NOT NULL,
    nationality_id INTEGER NOT NULL, nationality_code TEXT NOT NULL,
    nationality_key TEXT NOT NULL, nationality_name TEXT NOT NULL, birth_date TEXT, snapshot_date TEXT NOT NULL,
    age INTEGER, gender INTEGER NOT NULL CHECK (gender IN (0, 1)), positions TEXT NOT NULL,
    overall INTEGER NOT NULL, potential INTEGER NOT NULL,
    best_position TEXT NOT NULL, best_rating INTEGER NOT NULL, height INTEGER, weight INTEGER,
    preferred_foot TEXT NOT NULL, attacking_work_rate TEXT NOT NULL, defensive_work_rate TEXT NOT NULL,
    attributes_json TEXT NOT NULL, ratings_json TEXT NOT NULL, raw_json TEXT NOT NULL,
    UNIQUE(version, player_id)
  );
  CREATE TABLE player_team (
    player_key TEXT NOT NULL REFERENCES player_edition(key) ON DELETE CASCADE, version INTEGER NOT NULL,
    player_id INTEGER NOT NULL, team_id INTEGER NOT NULL, team_key TEXT NOT NULL, team_name TEXT NOT NULL,
    league_id INTEGER, league_key TEXT NOT NULL, league_name TEXT NOT NULL, position TEXT NOT NULL,
    jersey_number INTEGER, PRIMARY KEY(player_key, team_id)
  );
  CREATE TABLE league_edition (
    key TEXT PRIMARY KEY, version INTEGER NOT NULL, league_id INTEGER NOT NULL,
    league_key TEXT NOT NULL, league_name TEXT NOT NULL, country_id INTEGER,
    country_name TEXT NOT NULL, country_code TEXT NOT NULL, level INTEGER,
    is_women INTEGER, team_count INTEGER NOT NULL DEFAULT 0,
    player_count INTEGER NOT NULL DEFAULT 0, raw_json TEXT NOT NULL,
    UNIQUE(version, league_id)
  );
  CREATE TABLE team_edition (
    key TEXT PRIMARY KEY, version INTEGER NOT NULL, team_id INTEGER NOT NULL,
    team_key TEXT NOT NULL, team_name TEXT NOT NULL, league_id INTEGER,
    league_key TEXT NOT NULL, league_name TEXT NOT NULL, country_id INTEGER,
    country_name TEXT NOT NULL, country_code TEXT NOT NULL,
    is_national INTEGER NOT NULL CHECK (is_national IN (0, 1)),
    squad_size INTEGER NOT NULL DEFAULT 0, overall INTEGER, attack INTEGER,
    midfield INTEGER, defence INTEGER, foundation_year INTEGER, raw_json TEXT NOT NULL,
    UNIQUE(version, team_id)
  );
  CREATE TABLE referee_edition (
    key TEXT PRIMARY KEY, version INTEGER NOT NULL, referee_id INTEGER NOT NULL,
    referee_key TEXT NOT NULL, referee_name TEXT NOT NULL, first_name TEXT NOT NULL,
    last_name TEXT NOT NULL, nationality_id INTEGER NOT NULL,
    nationality_key TEXT NOT NULL, nationality_name TEXT NOT NULL, nationality_code TEXT NOT NULL,
    birth_date TEXT, snapshot_date TEXT NOT NULL, age INTEGER,
    gender INTEGER NOT NULL CHECK (gender IN (0, 1)), height INTEGER, weight INTEGER,
    foul_strictness INTEGER, card_strictness INTEGER, is_real INTEGER,
    league_count INTEGER NOT NULL DEFAULT 0, raw_json TEXT NOT NULL,
    UNIQUE(version, referee_id)
  );
  CREATE TABLE stadium_edition (
    key TEXT PRIMARY KEY, version INTEGER NOT NULL, stadium_id INTEGER NOT NULL,
    stadium_key TEXT NOT NULL, stadium_name TEXT NOT NULL, country_id INTEGER,
    country_name TEXT NOT NULL, country_code TEXT NOT NULL, capacity INTEGER NOT NULL,
    year_built INTEGER, pitch_length INTEGER, pitch_width INTEGER,
    is_licensed INTEGER, is_small_sided INTEGER,
    team_count INTEGER NOT NULL DEFAULT 0, raw_json TEXT NOT NULL,
    UNIQUE(version, stadium_id)
  );
  CREATE TABLE referee_league (
    referee_key TEXT NOT NULL REFERENCES referee_edition(key) ON DELETE CASCADE,
    version INTEGER NOT NULL, referee_id INTEGER NOT NULL, league_id INTEGER NOT NULL,
    league_key TEXT NOT NULL, league_name TEXT NOT NULL,
    PRIMARY KEY(referee_key, league_id)
  );
  CREATE TABLE stadium_team (
    stadium_key TEXT NOT NULL REFERENCES stadium_edition(key) ON DELETE CASCADE,
    version INTEGER NOT NULL, stadium_id INTEGER NOT NULL, team_id INTEGER NOT NULL,
    team_key TEXT NOT NULL, team_name TEXT NOT NULL,
    PRIMARY KEY(stadium_key, team_id)
  );
  CREATE VIRTUAL TABLE player_search USING fts5(player_key UNINDEXED, display_name, aliases, teams,
    nationality, leagues, tokenize='unicode61 remove_diacritics 2');
`);

export const rawTableName = (fifa: Fifa, table: Table): string => `raw_${fifa}_${table}`;

const canonicalIndexesSql = `
    CREATE INDEX idx_player_team_edition ON player_team(version, team_id);
    CREATE INDEX idx_player_league_edition ON player_team(version, league_id);
    CREATE INDEX idx_team_league_edition ON team_edition(version, league_id);
    CREATE INDEX idx_referee_league_edition ON referee_league(version, league_id);
    CREATE INDEX idx_stadium_team_edition ON stadium_team(version, team_id);
    UPDATE team_edition SET squad_size = (
      SELECT count(DISTINCT player_key) FROM player_team pt
      WHERE pt.version = team_edition.version AND pt.team_id = team_edition.team_id
    );
    UPDATE league_edition SET
      team_count = (
        SELECT count(*) FROM team_edition t
        WHERE t.version = league_edition.version AND t.league_id = league_edition.league_id
      ),
      player_count = (
        SELECT count(DISTINCT player_key) FROM player_team pt
        WHERE pt.version = league_edition.version AND pt.league_id = league_edition.league_id
      );
    UPDATE referee_edition SET league_count = (
      SELECT count(*) FROM referee_league rl WHERE rl.referee_key = referee_edition.key
    );
    UPDATE stadium_edition SET team_count = (
      SELECT count(*) FROM stadium_team st WHERE st.stadium_key = stadium_edition.key
    );
    INSERT INTO player_search
      SELECT p.key, p.display_name, p.aliases, coalesce(group_concat(DISTINCT pt.team_name), ''),
        p.nationality_name, coalesce(group_concat(DISTINCT pt.league_name), '')
      FROM player_edition p LEFT JOIN player_team pt ON pt.player_key = p.key GROUP BY p.key;
    CREATE INDEX idx_player_version ON player_edition(version);
    CREATE INDEX idx_player_gender ON player_edition(gender);
    CREATE INDEX idx_player_nation ON player_edition(nationality_key);
    CREATE INDEX idx_player_age ON player_edition(age);
    CREATE INDEX idx_player_overall ON player_edition(overall);
    CREATE INDEX idx_player_potential ON player_edition(potential);
    CREATE INDEX idx_player_rating ON player_edition(best_rating);
    CREATE INDEX idx_team_key ON player_team(team_key);
    CREATE INDEX idx_league_key ON player_team(league_key);
    CREATE INDEX idx_team_player ON player_team(player_key);
    CREATE INDEX idx_team_edition_version ON team_edition(version);
    CREATE INDEX idx_team_edition_name ON team_edition(team_key);
    CREATE INDEX idx_team_edition_league ON team_edition(league_key);
    CREATE INDEX idx_team_edition_country ON team_edition(country_id);
    CREATE INDEX idx_team_edition_national ON team_edition(is_national);
    CREATE INDEX idx_team_edition_overall ON team_edition(overall);
    CREATE INDEX idx_league_edition_version ON league_edition(version);
    CREATE INDEX idx_league_edition_name ON league_edition(league_key);
    CREATE INDEX idx_league_edition_country ON league_edition(country_id);
    CREATE INDEX idx_referee_edition_version ON referee_edition(version);
    CREATE INDEX idx_referee_edition_gender ON referee_edition(gender);
    CREATE INDEX idx_referee_edition_name ON referee_edition(referee_key);
    CREATE INDEX idx_referee_edition_nation ON referee_edition(nationality_id);
    CREATE INDEX idx_referee_edition_age ON referee_edition(age);
    CREATE INDEX idx_referee_league_key ON referee_league(league_key);
    CREATE INDEX idx_referee_league_referee ON referee_league(referee_key);
    CREATE INDEX idx_stadium_edition_version ON stadium_edition(version);
    CREATE INDEX idx_stadium_edition_name ON stadium_edition(stadium_key);
    CREATE INDEX idx_stadium_edition_country ON stadium_edition(country_id);
    CREATE INDEX idx_stadium_edition_capacity ON stadium_edition(capacity);
    CREATE INDEX idx_stadium_team_key ON stadium_team(team_key);
    CREATE INDEX idx_stadium_team_stadium ON stadium_team(stadium_key);
  `;

export const finalizeCanonicalSchema = (db: DatabaseSync): void => {
  db.exec(canonicalIndexesSql);
};
