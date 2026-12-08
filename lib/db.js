import { neon } from '@neondatabase/serverless';

let _sql, _ready;
export function sql() {
  if (!_sql) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL manquant');
    _sql = neon(process.env.DATABASE_URL);
  }
  return _sql;
}

// Crée les tables au premier appel (rien à faire à la main).
export async function db() {
  const q = sql();
  if (!_ready) {
    _ready = (async () => {
      await q`CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, nom TEXT UNIQUE NOT NULL, mdp TEXT NOT NULL,
        pro BOOLEAN NOT NULL DEFAULT FALSE, cle TEXT UNIQUE NOT NULL, stripe_client TEXT, cree TIMESTAMPTZ NOT NULL DEFAULT now())`;
      await q`CREATE TABLE IF NOT EXISTS fonds (
        id TEXT PRIMARY KEY, user_id INT NOT NULL REFERENCES users(id), nom TEXT NOT NULL, categorie TEXT NOT NULL,
        image TEXT NOT NULL, apercu TEXT NOT NULL, mo INT NOT NULL DEFAULT 4, dye JSONB NOT NULL,
        taille INT NOT NULL DEFAULT 0, statut TEXT NOT NULL DEFAULT 'attente', premium BOOLEAN NOT NULL DEFAULT FALSE,
        cree TIMESTAMPTZ NOT NULL DEFAULT now())`;
      await q`ALTER TABLE users ADD COLUMN IF NOT EXISTS credits INT NOT NULL DEFAULT 0`;
      await q`ALTER TABLE users ADD COLUMN IF NOT EXISTS credit_jour DATE`;
      await q`ALTER TABLE users ADD COLUMN IF NOT EXISTS credit_gagnes INT NOT NULL DEFAULT 0`;
      await q`ALTER TABLE users ADD COLUMN IF NOT EXISTS credit_debut TIMESTAMPTZ`;
      await q`CREATE TABLE IF NOT EXISTS credit_prises (user_id INT NOT NULL, fond_id TEXT NOT NULL, cree TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY (user_id, fond_id))`;
      await q`ALTER TABLE fonds ADD COLUMN IF NOT EXISTS fluide TEXT`;
      await q`CREATE TABLE IF NOT EXISTS fluides (code TEXT PRIMARY KEY, hash TEXT UNIQUE NOT NULL, data TEXT NOT NULL, cree TIMESTAMPTZ NOT NULL DEFAULT now())`;
      await q`CREATE TABLE IF NOT EXISTS reglages (id TEXT PRIMARY KEY, user_id INT NOT NULL REFERENCES users(id), nom TEXT NOT NULL, code TEXT NOT NULL, cree TIMESTAMPTZ NOT NULL DEFAULT now())`;
      await q`CREATE TABLE IF NOT EXISTS likes (user_id INT NOT NULL, fond_id TEXT NOT NULL, PRIMARY KEY (user_id, fond_id))`;
    })().catch((e) => { _ready = null; throw e; });
  }
  await _ready;
  return q;
}
