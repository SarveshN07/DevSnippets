import { GEMINI_API_KEY } from "@/api";
import { ThemeProvider } from "@/context/ThemeContext";
import { initDatabase } from "@/database/schema";
import { ensureDirectoryExists } from "@/services/file.services";
import { Stack } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect } from "react";

export default function RootLayout() {
  useEffect(() => {
    const initialize = async () => {
      initDatabase();
      ensureDirectoryExists();

      await initializeApiKey();
    };

    initialize();
  }, []);
  return (
    <ThemeProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="(tabs)"></Stack.Screen>
        <Stack.Screen name="snippets/Create"></Stack.Screen>
        <Stack.Screen name="snippets/[id]"></Stack.Screen>
        <Stack.Screen name="snippets/edit/[id]"></Stack.Screen>
      </Stack>
    </ThemeProvider>
  );
}

const initializeApiKey = async () => {
  const key = await SecureStore.getItemAsync("gemini_api_key");

  if (!key) {
    await SecureStore.setItemAsync("gemini_api_key", GEMINI_API_KEY);
  }
};
