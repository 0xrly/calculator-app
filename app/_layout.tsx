import { View, Text, StatusBar, Platform } from "react-native";
import React, { useEffect } from "react";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { SpaceMono_400Regular } from "@expo-google-fonts/space-mono";
import { globalStyles } from "@/styles/global-styles";
import * as NavigationBar from "expo-navigation-bar";

const isAndroid = Platform.OS === "android";
if (isAndroid) {
  NavigationBar.setBackgroundColorAsync("black");
}
const RootLayout = () => {
  SplashScreen.preventAutoHideAsync();
  const [loaded, error] = useFonts({
    SpaceMono: SpaceMono_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  if (loaded) {
    console.log("Fonts loaded successfully");
  }
  return (
    <View style={globalStyles.background}>
      <Text>RootLayout</Text>
      <Slot />
      <StatusBar barStyle={"light-content"} />
    </View>
  );
};

export default RootLayout;
