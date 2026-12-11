import { SQLiteDatabase } from 'expo-sqlite';

export type Mood = { id: number; emoji: string; label: string; note: string | null; created_at: string };
export type Letter = { id: number; body: string; created_at: string };
export type PlanItem = { id: number; section: string; text: string };
export type Contact = { id: number; name: string; phone: string };

export async function migrate(db: SQLiteDatabase) {
  // An early test build used this same file with a different table layout.
  // If those old tables are found, remove them so the tables below can be created.
  const moodColumns = await db.getAllAsync<{ name: string }>('PRAGMA table_info(moods)');
  if (moodColumns.length > 0 && !moodColumns.some(col => col.name === 'emoji')) {
    await db.execAsync('DROP TABLE IF EXISTS moods; DROP TABLE IF EXISTS letters;');
  }

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS moods (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      emoji TEXT NOT NULL,
      label TEXT NOT NULL,
      note TEXT,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );
    CREATE TABLE IF NOT EXISTS letters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      body TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );
    CREATE TABLE IF NOT EXISTS plan_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      section TEXT NOT NULL,
      text TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL
    );
  `);
}