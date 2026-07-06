import { Snippet } from "@/types/snippet";
import { saveFile } from "./file.services";

export type ExportFormat = "txt" | "js" | "json";

export const exportSnippet = (snippet: Snippet, format: ExportFormat): void => {
  let fileName = "";
  let content = "";

  switch (format) {
    case "txt":
      fileName = `${snippet.title}.txt`;
      content = `Title: ${snippet.title}

Language: ${snippet.language}

Tags: ${snippet.tags.join(", ")}

--------------------------------

${snippet.code}`;
      break;

    case "js":
      fileName = `${snippet.title}.js`;
      content = snippet.code;
      break;

    case "json":
      fileName = `${snippet.title}.json`;
      content = JSON.stringify(snippet, null, 2);
      break;
  }

  saveFile(fileName, content);
};
