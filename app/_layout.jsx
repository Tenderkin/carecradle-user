import { ModalContextProvider } from "@/context/modalcontext";
import { useColorScheme } from "@/hooks/useColorScheme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { PaperProvider } from "react-native-paper";
import "react-native-reanimated";
import { AuthProvider } from "../context/authContext";
import "../global.css";
export default function RootLayout() {
  const colorScheme = useColorScheme();
  const queryClient = new QueryClient();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    inter: require("../assets/fonts/Inter_18pt-Regular.ttf"),
    interMedium: require("../assets/fonts/Inter_18pt-Medium.ttf"),
  });
  useEffect(() => {
    async function Check() {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        router.replace("/(home)");
      } else {
        router.replace("/(home)");
      }
    }
    Check();
  }, []);
  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }
  // override default Text render
  const defaultProps = {
    style: { fontFamily: "inter" },
  };
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps = { ...Text.defaultProps, ...defaultProps };

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
        <ModalContextProvider>
          <AuthProvider>
            <Stack>
              <Stack.Screen name="walkthrought" />
              <Stack.Screen
                name="(auth)"
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="(main)" options={{ headerShown: false }} />
              <Stack.Screen
                name="(masterdata)"
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="(others)"
                options={{
                  headerShown: false,
                }}
              />

              <Stack.Screen name="+not-found" />
            </Stack>
          </AuthProvider>
        </ModalContextProvider>
      </PaperProvider>
      <StatusBar style="auto" />
    </QueryClientProvider>
  );
}
