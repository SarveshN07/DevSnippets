import TabBarIcon from "@/components/TabBarIcon";
import { Colors } from "@/constants/Colors";
import { useTheme } from "@/context/ThemeContext";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  const { theme } = useTheme();
  const colors = Colors[theme];
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.card },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <TabBarIcon
              icon="home"
              color={color}
              size={size}
              focused={focused}
            />
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="Favorites"
        options={{
          title: "Favorites",
          tabBarIcon: ({ color, size, focused }) => (
            <TabBarIcon
              icon="heart"
              color={color}
              size={size}
              focused={focused}
            />
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="Files"
        options={{
          title: "Files",
          tabBarIcon: ({ color, size, focused }) => (
            <TabBarIcon
              icon="document"
              color={color}
              size={size}
              focused={focused}
            />
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="Settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size, focused }) => (
            <TabBarIcon
              icon="settings"
              color={color}
              size={size}
              focused={focused}
            />
          ),
        }}
      ></Tabs.Screen>
    </Tabs>
  );
}
