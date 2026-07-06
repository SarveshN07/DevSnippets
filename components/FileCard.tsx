import { Colors } from "@/constants/Colors";
import { LocalFile } from "@/types/file";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type FileCardProps = {
  file: LocalFile;
  onPress: () => void;
  theme?: "light" | "dark";
};

const FileCard = ({ file, onPress, theme = "light" }: FileCardProps) => {
  const colors = Colors[theme];
  return (
    <Pressable style={[styles.card, { backgroundColor: colors.card }]} onPress={onPress}>
      <View style={styles.info}>
        <Ionicons name="document-text-outline" size={28} color="#2563EB" />

        <View style={styles.textContainer}>
          <Text style={[styles.fileName, { color: colors.text }]}>{file.name}</Text>

          <Text style={[styles.fileSize, { color: colors.secondary }]}>
            {(file.size / 1024).toFixed(2)} KB
          </Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={22} color={colors.secondary} />
    </Pressable>
  );
};

export default FileCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },
  info: {
    flexDirection: "row",
    alignItems: "center",
  },
  textContainer: {
    marginLeft: 12,
  },
  fileName: {
    fontSize: 16,
    fontWeight: "600",
  },
  fileSize: {
    marginTop: 4,
    color: "#6B7280",
    fontSize: 13,
  },
});
