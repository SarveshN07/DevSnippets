import EmptyList from "@/components/EmptyList";
import SnippetCard from "@/components/SnippetCard";
import { Colors } from "@/constants/Colors";
import { useTheme } from "@/context/ThemeContext";
import {
  getFavoriteSnippets,
  toggleFavorite,
} from "@/services/snippet.service";
import { Snippet } from "@/types/snippet";
import { router, useFocusEffect } from "expo-router";
import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Favorites = () => {
  const { theme } = useTheme();
  const colors = Colors[theme];
  const [snippets, setSnippets] = useState<Snippet[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      const data = getFavoriteSnippets();
      setSnippets(data);
    }, []),
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Favorites</Text>

        <FlatList
          data={snippets}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={
            <EmptyList
              title="No Favorites Yet"
              message="Mark snippets as favorites to see them here."
              theme={theme}
            />
          }
          renderItem={({ item }) => (
            <SnippetCard
              snippet={item}
              theme={theme}
              onPress={() => {
                router.push(`/snippets/${item.id}`);
              }}
              onFavoritePress={() => {
                toggleFavorite(item.id, !item.favorite);

                // Refresh favorites list
                setSnippets((prev) =>
                  prev.filter((snippet) => snippet.id !== item.id),
                );
              }}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default Favorites;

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
});
