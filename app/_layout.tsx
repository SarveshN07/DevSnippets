import { initDatabase } from "@/database/schema";
import { Stack } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
  useEffect(() => {
    initDatabase();
  }, []);
  return (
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
  );
}
