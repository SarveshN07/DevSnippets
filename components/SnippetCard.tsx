import { Snippet } from "@/types/snippet";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type SnippetCardProps = {
  snippet: Snippet;
  onPress: () => void;
  onFavoritePress: () => void;
};

const SnippetCard = ({
  snippet,
  onPress,
  onFavoritePress,
}: SnippetCardProps) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.title}>{snippet.title}</Text>

        <Pressable onPress={onFavoritePress}>
          <Ionicons
            name={snippet.favorite ? "heart" : "heart-outline"}
            size={24}
            color={snippet.favorite ? "red" : "gray"}
          />
        </Pressable>
      </View>

      <Text style={styles.language}>{snippet.language}</Text>

      <Text numberOfLines={2} style={styles.code}>
        {snippet.code}
      </Text>

      <Text style={styles.tags}>
        {snippet.tags.map((tag) => `#${tag}`).join("   ")}
      </Text>
    </Pressable>
  );
};

export default SnippetCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
    marginRight: 10,
  },
  language: {
    fontSize: 14,
    color: "gray",
    marginTop: 6,
  },
  code: {
    marginTop: 10,
    fontFamily: "monospace",
  },
  tags: {
    marginTop: 12,
    color: "#2563EB",
    fontWeight: "500",
  },
});
