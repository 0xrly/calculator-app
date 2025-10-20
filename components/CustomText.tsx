import { View, Text, TextProps } from "react-native";
import React, { PropsWithChildren } from "react";
import { globalStyles } from "@/styles/global-styles";

interface CustomTextProps extends TextProps {
  variant?: "h1" | "h2";
}

const CustomText = ({ children, variant = "h2", ...rest }: CustomTextProps) => {
  return (
    <Text
      style={[
        { color: "white", fontFamily: "SpaceMono" },
        variant === "h1" && globalStyles.mainResult,
        variant === "h2" && globalStyles.subResult,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};

export default CustomText;
