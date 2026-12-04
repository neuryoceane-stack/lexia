/**
 * SQL à lancer à la main par Océane (Turso). Pas de drizzle-kit push, pas d'ALTER.
 * Les dates sont des secondes Unix, comme le mode timestamp de Drizzle.
 * Aucune table existante n'est modifiée.
 */
export const USAGE_EVENTS_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS ai_usage_events (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT,
  feature TEXT NOT NULL,
  model TEXT NOT NULL,
  input_tokens INTEGER,
  output_tokens INTEGER,
  estimated_cost_micro_usd INTEGER,
  status TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users (id) ON UPDATE NO ACTION ON DELETE SET NULL
)`,
  `CREATE INDEX IF NOT EXISTS ai_usage_events_created_at_idx ON ai_usage_events (created_at)`,
  `CREATE INDEX IF NOT EXISTS ai_usage_events_user_created_idx ON ai_usage_events (user_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS product_events (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT,
  name TEXT NOT NULL,
  props TEXT,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users (id) ON UPDATE NO ACTION ON DELETE SET NULL
)`,
  `CREATE INDEX IF NOT EXISTS product_events_name_created_idx ON product_events (name, created_at)`,
  `CREATE INDEX IF NOT EXISTS product_events_user_created_idx ON product_events (user_id, created_at)`,
] as const;

export const USAGE_EVENTS_SCHEMA_SQL =
  USAGE_EVENTS_SCHEMA_STATEMENTS.join(";\n\n") + ";\n";
