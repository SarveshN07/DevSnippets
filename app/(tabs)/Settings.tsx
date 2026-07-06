import { Colors } from "@/constants/Colors";
import { useTheme } from "@/context/ThemeContext";
import * as SecureStore from "expo-secure-store";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const colors = Colors[theme];

  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const key = await SecureStore.getItemAsync("gemini_api_key");

      if (key) {
        setApiKey(key);
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to load settings.");
    }
  };

  const saveSettings = async () => {
    try {
      await SecureStore.setItemAsync("gemini_api_key", apiKey);

      Alert.alert("Success", "Settings saved successfully.");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to save settings.");
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>Settings</Text>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.section, { color: colors.text }]}>Appearance</Text>

        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>

          <Switch value={theme === "dark"} onValueChange={toggleTheme} />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.section, { color: colors.text }]}>
          AI Settings
        </Text>

        <Text style={[styles.label, { color: colors.text }]}>
          Gemini API Key
        </Text>

        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.background,
              color: colors.text,
            },
          ]}
          placeholder="Enter Gemini API Key"
          placeholderTextColor={colors.secondary}
          secureTextEntry
          value={apiKey}
          onChangeText={setApiKey}
        />

        <Pressable style={styles.button} onPress={saveSettings}>
          <Text style={styles.buttonText}>Save Settings</Text>
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.section, { color: colors.text }]}>About</Text>

        <Text style={[styles.about, { color: colors.text }]}>DevSnippets</Text>

        <Text style={[styles.version, { color: colors.secondary }]}>
          Version 1.0.0
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },

  section: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 16,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  about: {
    fontSize: 16,
    fontWeight: "600",
  },

  version: {
    marginTop: 8,
  },
});
