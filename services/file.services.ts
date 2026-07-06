import { LocalFile } from "@/types/file";
import { Directory, File, Paths } from "expo-file-system";

export const DevSnippetDirectory = new Directory(Paths.document, "DevSnippets");

export const ensureDirectoryExists = () => {
  if (!DevSnippetDirectory.exists) {
    DevSnippetDirectory.create();
  }
};

export const getFiles = (): LocalFile[] => {
  const items = DevSnippetDirectory.list();

  return items
    .filter((item): item is File => item instanceof File)
    .map((file) => ({
      name: file.name,
      uri: file.uri,
      size: file.info().size ?? 0,
    }));
};

export const saveFile = (filename: string, content: string): void => {
  const file = new File(DevSnippetDirectory, filename);

  file.write(content);
};

export const readFile = async (fileName: string): Promise<string> => {
  const file = new File(DevSnippetDirectory, fileName);

  return await file.text();
};

export const deleteFile = (fileName: string): void => {
  const file = new File(DevSnippetDirectory, fileName);

  if (file.exists) {
    file.delete();
  }
};
