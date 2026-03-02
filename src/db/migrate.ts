import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database('chaipan.db');

export function migrate() {
  console.log('Running migrations...');
  
  // Create migrations table if not exists
  db.exec(`
    CREATE TABLE IF NOT EXISTS migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE,
      executed_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // For this simple implementation, we just run the schema.sql if it hasn't been run
  const migrationName = '001_initial_schema';
  const alreadyRun = db.prepare('SELECT id FROM migrations WHERE name = ?').get(migrationName);

  if (!alreadyRun) {
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    db.exec(schema);
    db.prepare('INSERT INTO migrations (name) VALUES (?)').run(migrationName);
    console.log('Successfully applied initial schema migration.');
  } else {
    console.log('Database is already up to date.');
  }
}

// Run if called directly
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  migrate();
}
