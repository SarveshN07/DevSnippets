import { Colors } from "@/constants/Colors";
import { useTheme } from "@/context/ThemeContext";
import { AIExplanation, explainSnippet } from "@/services/ai.services";
import { getSnippetById } from "@/services/snippet.service";
import { Snippet } from "@/types/snippet";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useCallback, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AIExplanationScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();
  const colors = Colors[theme];
  const [snippet, setSnippet] = useState<Snippet | null>(null);
  const [result, setResult] = useState<AIExplanation | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const loadExplanation = async () => {
        if (!id) return;

        const snippetData = getSnippetById(Number(id));

        if (!snippetData) {
          setLoading(false);
          return;
        }

        setSnippet(snippetData);

        try {
          const response = await explainSnippet(
            snippetData.code,
            snippetData.language,
          );

          setResult(response);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

      loadExplanation();
    }, [id]),
  );

  if (loading) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={[styles.loadingText, { color: colors.secondary }]}>Generating AI explanation...</Text>
      </SafeAreaView>
    );
  }

  if (!snippet || !result) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Unable to generate explanation.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: colors.text }]}>🤖 AI Analysis</Text>

        <View style={[styles.headerCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.snippetTitle, { color: colors.text }]}>{snippet.title}</Text>

          <View style={styles.languageBadge}>
            <Text style={styles.language}>{snippet.language}</Text>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>📖 Explanation</Text>

          <Text style={[styles.body, { color: colors.secondary }]}>{result.explanation}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>📝 Summary</Text>

          <Text style={[styles.body, { color: colors.secondary }]}>{result.summary}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>💡 Suggestions</Text>

          {result.suggestions.map((suggestion, index) => (
            <View key={index} style={styles.suggestionRow}>
              <Text style={styles.bullet}>✓</Text>

              <Text style={[styles.suggestion, { color: colors.secondary }]}>{suggestion}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AIExplanationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  content: {
    padding: 18,
    paddingBottom: 40,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 14,
    fontSize: 16,
    color: "#6B7280",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
  },

  snippetTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },

  languageBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#2563EB",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },

  language: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },

  body: {
    fontSize: 16,
    lineHeight: 26,
    color: "#374151",
  },

  suggestionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },

  bullet: {
    color: "#2563EB",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 10,
    marginTop: 1,
  },

  suggestion: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: "#374151",
  },
});
