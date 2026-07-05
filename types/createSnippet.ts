import { Snippet } from "./snippet";

export type CreateSnippet = Omit<Snippet, "id" | "createdAt" | "updatedAt">;
