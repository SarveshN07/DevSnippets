import { File } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { DevSnippetDirectory } from "./file.services";

export const shareFile = async (fileName: string): Promise<void> => {
  const file = new File(DevSnippetDirectory, fileName);

  if (!file.exists) {
    throw new Error("File not found");
  }

  const available = await Sharing.isAvailableAsync();

  if (!available) {
    throw new Error("Sharing is not available on this device.");
  }

  await Sharing.shareAsync(file.uri);
};
