import EmptyList from "@/components/EmptyList";
import SnippetCard from "@/components/SnippetCard";
import {
  getAllSnippets,
  searchSnippets,
  toggleFavorite,
} from "@/services/snippet.service";
import { Snippet } from "@/types/snippet";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useFocusEffect(
    React.useCallback(() => {
      const data = getAllSnippets();
      setSnippets(data);
    }, []),
  );

  const handleSearch = (text: string) => {
    setSearchQuery(text);

    if (text.trim() === "") {
      const data = getAllSnippets();
      setSnippets(data);
    } else {
      const data = searchSnippets(text);
      setSnippets(data);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>My Snippets</Text>

        <TextInput
          placeholder="Search snippets..."
          value={searchQuery}
          onChangeText={handleSearch}
          style={styles.searchInput}
        />

        <FlatList
          data={snippets}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={
            <EmptyList
              title="No Snippets Yet"
              message="Tap The Add Button to create your first snippet"
            />
          }
          renderItem={({ item }) => (
            <SnippetCard
              snippet={item}
              onPress={() => {
                router.push(`/snippets/${item.id}`);
              }}
              onFavoritePress={() => {
                toggleFavorite(item.id, !item.favorite);
                const data = getAllSnippets();
                setSnippets(data);
              }}
            />
          )}
          showsVerticalScrollIndicator={false}
        />

        <Pressable
          style={styles.floatingButton}
          onPress={() => {
            router.push("./snippets/Create");
          }}
        >
          <Ionicons name="add" size={28} color="white" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Home;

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
  searchInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  floatingButton: {
    backgroundColor: "#2563EB",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 30,
    right: 20,
    elevation: 5,
  },
});
