import { Ionicons } from "@expo/vector-icons";
import React from "react";

type TabBarIconProps = {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  size: number;
  focused: boolean;
};

export default function TabBarIcon({
  icon,
  color,
  size,
  focused,
}: TabBarIconProps) {
  return (
    <Ionicons
      name={
        focused ? icon : (`${icon}-outline` as keyof typeof Ionicons.glyphMap)
      }
      size={size}
      color={color}
    />
  );
}
