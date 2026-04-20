import * as SQLite from 'expo-sqlite';
import { CREATE_COMPARISONS_TABLE } from './migrations';

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

export async function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync('compara_preco.db');
  }
  return databasePromise;
}

export async function initDatabase() {
  const db = await getDatabase();
  await db.execAsync(CREATE_COMPARISONS_TABLE);
}
