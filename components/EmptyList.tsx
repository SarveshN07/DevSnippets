import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type EmptyListProps = {
  title: string;
  message: string;
  theme?: "light" | "dark";
};

const EmptyList = ({ title, message, theme = "light" }: EmptyListProps) => {
  const colors = Colors[theme];
  return (
    <View style={styles.container}>
      <Ionicons name="document-text-outline" size={70} color={colors.secondary} />

      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>

      <Text style={[styles.message, { color: colors.secondary }]}>{message}</Text>
    </View>
  );
};

export default EmptyList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    marginTop: 80,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 16,
  },
  message: {
    fontSize: 16,
    color: "gray",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 22,
  },
});
