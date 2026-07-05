import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type EmptyListProps = {
  title: string;
  message: string;
};

const EmptyList = ({ title, message }: EmptyListProps) => {
  return (
    <View style={styles.container}>
      <Ionicons name="document-text-outline" size={70} color="#BDBDBD" />

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.message}>{message}</Text>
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
