import { Stack } from "expo-router";

export default function RootLayoutNav() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)"></Stack.Screen>
      <Stack.Screen name="snippets/create"></Stack.Screen>
      <Stack.Screen name="snippets/[id]"></Stack.Screen>
      <Stack.Screen name="snippets/edit"></Stack.Screen>
    </Stack>
  );
}
