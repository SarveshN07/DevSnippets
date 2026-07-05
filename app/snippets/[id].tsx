import { deleteSnippet, getSnippetById } from "@/services/snippet.service";
import { Snippet } from "@/types/snippet";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SnippetDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [snippet, setSnippet] = useState<Snippet | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (!id) return;

      const data = getSnippetById(Number(id));
      setSnippet(data);
    }, [id]),
  );

  if (!snippet) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.notFound}>Snippet not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      "Delete Snippet",
      "Are you sure you want to delete this snippet?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            const deleted = deleteSnippet(Number(id));

            if (deleted) {
              Alert.alert("Success", "Snippet deleted successfully.");
              router.back();
            } else {
              Alert.alert("Error", "Snippet not found.");
            }
          },
        },
      ],
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{snippet.title}</Text>

        <View style={styles.languageBadge}>
          <Text style={styles.language}>{snippet.language}</Text>
        </View>

        <Text style={styles.tags}>
          {snippet.tags.map((tag) => `#${tag}`).join("  ")}
        </Text>

        <View style={styles.codeContainer}>
          <Text style={styles.code}>{snippet.code}</Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => router.push(`/snippets/edit/${snippet.id}`)}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.deleteButton]}
          onPress={handleDelete}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() => Alert.alert("AI", "AI Explanation coming soon!")}
        >
          <Text style={styles.buttonText}>Explain with AI</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SnippetDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  notFound: {
    fontSize: 20,
    fontWeight: "600",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  languageBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#2563EB",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 16,
  },
  language: {
    color: "#fff",
    fontWeight: "600",
  },
  tags: {
    fontSize: 15,
    color: "#2563EB",
    marginBottom: 20,
  },
  codeContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    elevation: 3,
  },
  code: {
    fontFamily: "monospace",
    fontSize: 15,
  },
  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  deleteButton: {
    backgroundColor: "#DC2626",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
