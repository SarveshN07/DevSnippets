import db from "@/database/database";
import { CreateSnippet } from "@/types/createSnippet";
import { Snippet } from "@/types/snippet";

export const createSnippet = (snippet: CreateSnippet): number => {
  const now = new Date().toISOString();
  const result = db.runSync(
    `
        INSERT INTO snippets (
        title,
        code,
        language,
        tags,
        favorite,
        createdAt,
        updatedAt
      )
      VALUES (?, ?, ?, ?, ?, ?, ?);
    `,
    [
      snippet.title,
      snippet.code,
      snippet.language,
      snippet.tags.join(","),
      snippet.favorite ? 1 : 0,
      now,
      now,
    ],
  );
  return result.lastInsertRowId as number;
};

export const getAllSnippets = (): Snippet[] => {
  const rows = db.getAllSync(`
    SELECT *
    FROM snippets
    ORDER BY updatedAt DESC;
  `);

  return rows.map((row: any) => ({
    id: row.id,
    title: row.title,
    code: row.code,
    language: row.language,
    tags: row.tags ? row.tags.split(",") : [],
    favorite: Boolean(row.favorite),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }));
};

export const getSnippetById = (id: number): Snippet | null => {
  const row: any = db.getFirstSync(
    `
      SELECT *
      FROM snippets
      WHERE id = ?;
    `,
    [id],
  );

  if (!row) return null;

  return {
    id: row.id,
    title: row.title,
    code: row.code,
    language: row.language,
    tags: row.tags ? row.tags.split(",") : [],
    favorite: Boolean(row.favorite),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
};

export const updateSnippet = (id: number, snippet: CreateSnippet): void => {
  const now = new Date().toISOString();

  db.runSync(
    `
      UPDATE snippets
      SET
        title = ?,
        code = ?,
        language = ?,
        tags = ?,
        favorite = ?,
        updatedAt = ?
      WHERE id = ?;
    `,
    [
      snippet.title,
      snippet.code,
      snippet.language,
      snippet.tags.join(","),
      snippet.favorite ? 1 : 0,
      now,
      id,
    ],
  );
};

export const deleteSnippet = (id: number): boolean => {
  const result = db.runSync(
    `
      DELETE FROM snippets
      WHERE id = ?;
    `,
    [id],
  );
  return result.changes > 0;
};

export const toggleFavorite = (id: number, favorite: boolean): void => {
  db.runSync(
    `
      UPDATE snippets
      SET
        favorite = ?,
        updatedAt = ?
      WHERE id = ?;
    `,
    [favorite ? 1 : 0, new Date().toISOString(), id],
  );
};

export const searchSnippets = (query: string): Snippet[] => {
  const searchQuery = `%${query}%`;

  const rows = db.getAllSync(
    `
      SELECT *
      FROM snippets
      WHERE
        LOWER(title) LIKE LOWER(?)
        OR LOWER(language) LIKE LOWER(?)
        OR LOWER(tags) LIKE LOWER(?)
      ORDER BY updatedAt DESC;
    `,
    [searchQuery, searchQuery, searchQuery],
  );

  return rows.map((row: any) => ({
    id: row.id,
    title: row.title,
    code: row.code,
    language: row.language,
    tags: row.tags ? row.tags.split(",") : [],
    favorite: Boolean(row.favorite),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }));
};

export const getFavoriteSnippets = (): Snippet[] => {
  const rows = db.getAllSync(`
    SELECT *
    FROM snippets
    WHERE favorite = 1
    ORDER BY updatedAt DESC;
  `);

  return rows.map((row: any) => ({
    id: row.id,
    title: row.title,
    code: row.code,
    language: row.language,
    tags: row.tags ? row.tags.split(",") : [],
    favorite: Boolean(row.favorite),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }));
};
