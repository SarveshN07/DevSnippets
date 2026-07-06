import EmptyList from "@/components/EmptyList";
import FileCard from "@/components/FileCard";
import { Colors } from "@/constants/Colors";
import { useTheme } from "@/context/ThemeContext";
import { getFiles } from "@/services/file.services";
import { LocalFile } from "@/types/file";
import { router, useFocusEffect } from "expo-router";
import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Files = () => {
  const { theme } = useTheme();
  const colors = Colors[theme];
  const [files, setFiles] = useState<LocalFile[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      const data = getFiles();
      setFiles(data);
    }, []),
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Files</Text>

        <FlatList
          data={files}
          keyExtractor={(item) => item.uri}
          renderItem={({ item }) => (
            <FileCard
              file={item}
              theme={theme}
              onPress={() => {
                router.push(`/files/${encodeURIComponent(item.name)}`);
              }}
            />
          )}
          ListEmptyComponent={
            <EmptyList
              title="No Files Yet"
              message="Export or save a file to view it here."
              theme={theme}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default Files;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  testButton: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 16,
  },

  testButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
