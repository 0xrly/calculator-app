import { View, Text, Pressable } from "react-native";
import React from "react";
import { globalStyles } from "@/styles/global-styles";
import { Colors } from "@/constants/Colors";
import * as Haptics from "expo-haptics";
interface CalculatorButtonProps {
  label: string;
  color?: string;
  blackText?: boolean;
  onPress: () => void;
  size?: "small" | "large" | "medium";
}
const CalculatorButton = ({
  label,
  color = Colors.darkGray,
  blackText = false,
  onPress,
  size = "medium",
}: CalculatorButtonProps) => {
  return (
    <Pressable
      style={({ pressed }) => ({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.8 : 1,
        width: size === "large" ? 180 : size === "small" ? 70 : 80,
      })}
      onPress={() => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        onPress();
      }}
    >
      <Text
        style={{
          ...globalStyles.buttonText,
          color: blackText ? "black" : "white",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default CalculatorButton;
