import { getDatabase } from './db';
import { ComparisonRecord, ComparisonRow } from '../types/comparison';

export async function saveComparison(record: ComparisonRecord): Promise<void> {
  const db = await getDatabase();

  await db.runAsync(
    `INSERT INTO comparisons (id, created_at, comparison_type, items_json)
     VALUES (?, ?, ?, ?)`,
    [record.id, record.createdAt, record.comparisonType, JSON.stringify(record.items)]
  );
}

export async function listComparisons(): Promise<ComparisonRecord[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<ComparisonRow>(
    `SELECT id, created_at, comparison_type, items_json
     FROM comparisons
     ORDER BY datetime(created_at) DESC`
  );

  return rows.map((row) => ({
    id: row.id,
    createdAt: row.created_at,
    comparisonType: row.comparison_type,
    items: JSON.parse(row.items_json),
  }));
}

export async function clearComparisons(): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(`DELETE FROM comparisons`);
}
