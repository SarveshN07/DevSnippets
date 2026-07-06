import { Colors } from "@/constants/Colors";
import { useTheme } from "@/context/ThemeContext";
import { getSnippetById, updateSnippet } from "@/services/snippet.service";
import { Picker } from "@react-native-picker/picker";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EditSnippet = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  console.log(id);
  const { theme } = useTheme();
  const colors = Colors[theme];
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [tags, setTags] = useState("");
  const [code, setCode] = useState("");
  const [favorite, setFavorite] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!id) return;

      const snippet = getSnippetById(Number(id));

      if (!snippet) {
        Alert.alert("Error", "Snippet not found.");
        router.back();
        return;
      }

      setTitle(snippet.title);
      setLanguage(snippet.language);
      setTags(snippet.tags.join(", "));
      setCode(snippet.code);
      setFavorite(snippet.favorite);
    }, [id]),
  );

  const handleUpdate = () => {
    if (!title.trim()) {
      Alert.alert("Validation Error", "Please enter a title.");
      return;
    }

    if (!language) {
      Alert.alert("Validation Error", "Please select a language.");
      return;
    }

    if (!code.trim()) {
      Alert.alert("Validation Error", "Please enter some code.");
      return;
    }

    updateSnippet(Number(id), {
      title: title.trim(),
      language,
      code: code.trim(),
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0),
      favorite,
    });

    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>Edit Snippet</Text>

      <Text style={[styles.label, { color: colors.text }]}>Title</Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.secondary }]}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={[styles.label, { color: colors.text }]}>Language</Text>

      <View style={[styles.pickerContainer, { borderColor: colors.secondary, backgroundColor: colors.card }]}>
        <Picker
          selectedValue={language}
          onValueChange={(value) => setLanguage(value)}
          style={{ color: colors.text }}
          dropdownIconColor={colors.secondary}
        >
          <Picker.Item label="Select Language" value="" />
          <Picker.Item label="JavaScript" value="JavaScript" />
          <Picker.Item label="TypeScript" value="TypeScript" />
          <Picker.Item label="Python" value="Python" />
          <Picker.Item label="Java" value="Java" />
          <Picker.Item label="C" value="C" />
          <Picker.Item label="C++" value="C++" />
          <Picker.Item label="C#" value="C#" />
          <Picker.Item label="Go" value="Go" />
          <Picker.Item label="Rust" value="Rust" />
          <Picker.Item label="Kotlin" value="Kotlin" />
          <Picker.Item label="Swift" value="Swift" />
          <Picker.Item label="PHP" value="PHP" />
          <Picker.Item label="HTML" value="HTML" />
          <Picker.Item label="CSS" value="CSS" />
          <Picker.Item label="SQL" value="SQL" />
        </Picker>
      </View>

      <Text style={[styles.label, { color: colors.text }]}>Tags</Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.secondary }]}
        value={tags}
        onChangeText={setTags}
      />

      <Text style={[styles.label, { color: colors.text }]}>Code</Text>
      <TextInput
        style={[styles.input, styles.codeInput, { backgroundColor: colors.card, color: colors.text, borderColor: colors.secondary }]}
        value={code}
        onChangeText={setCode}
        multiline
        textAlignVertical="top"
      />

      <View style={styles.switchContainer}>
        <Text style={[styles.label, { color: colors.text }]}>Favorite</Text>
        <Switch value={favorite} onValueChange={setFavorite} />
      </View>

      <Button title="Update Snippet" onPress={handleUpdate} />
    </SafeAreaView>
  );
};

export default EditSnippet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  codeInput: {
    height: 180,
    marginBottom: 20,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    overflow: "hidden",
  },
  switchContainer: {
    marginVertical: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
