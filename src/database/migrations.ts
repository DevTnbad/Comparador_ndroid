export const CREATE_COMPARISONS_TABLE = `
  CREATE TABLE IF NOT EXISTS comparisons (
    id TEXT PRIMARY KEY NOT NULL,
    created_at TEXT NOT NULL,
    comparison_type TEXT NOT NULL,
    items_json TEXT NOT NULL
  );
`;
