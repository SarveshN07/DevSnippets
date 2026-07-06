import { Colors } from "@/constants/Colors";
import { useTheme } from "@/context/ThemeContext";
import { deleteFile, readFile } from "@/services/file.services";
import { shareFile } from "@/services/share.services";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useCallback, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FileDetails = () => {
  const params = useLocalSearchParams<{ name: string | string[] }>();
  const { theme } = useTheme();
  const colors = Colors[theme];
  const name = Array.isArray(params.name) ? params.name[0] : params.name;
  console.log(name);
  const [content, setContent] = useState("");

  useFocusEffect(
    useCallback(() => {
      const loadFile = async () => {
        if (!name) return;

        const fileContent = await readFile(name);
        setContent(fileContent);
      };

      loadFile();
    }, [name]),
  );

  const handleDelete = () => {
    if (!name) return;

    Alert.alert("Delete File", "Are you sure you want to delete this file?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteFile(name);

          router.back();
        },
      },
    ]);
  };

  const handleShare = async () => {
    if (!name) return;

    try {
      await shareFile(name);
    } catch (error) {
      Alert.alert("Error", "Unable to share file.");
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.fileName, { color: colors.text }]}>{name}</Text>

        <Text style={[styles.heading, { color: colors.text }]}>Contents</Text>

        <Text style={[styles.codeBlock, { backgroundColor: colors.card, color: colors.text }]}>{content}</Text>

        <Pressable style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.buttonText}>Delete File</Text>
        </Pressable>
        <Pressable style={styles.SharingButton} onPress={handleShare}>
          <Text style={styles.buttonText}>Share File</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FileDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    padding: 16,
  },
  fileName: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  codeBlock: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    fontFamily: "monospace",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 30,
  },
  deleteButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  SharingButton: {
    backgroundColor: "#0ed22c",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
});
