import { ModalContextProvider } from "@/context/modalcontext";
import { useColorScheme } from "@/hooks/useColorScheme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { router, Stack } from "expo-router";
import React, { useEffect } from "react";
import { PaperProvider } from "react-native-paper";
import "react-native-reanimated";
import { AuthProvider } from "../context/authContext";
import { ErrModalProvider } from "../context/errormodalcontext";
import { SubscriptionProvider } from "../context/subscriptioncontext";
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
      console.log("totktktjothj kgihtik ghktrhktj hjkhg", token);
      if (token) {
        router.replace("/(home)");
      } else {
        router.replace("/(auth)");
      }
    }
    Check();
  }, []);
  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }
  // const oldRender = Text.render;
  // Text.render = function (...args) {
  //   const origin = oldRender.call(this, ...args);
  //   return React.cloneElement(origin, {
  //     style: [{ fontFamily: "inter" }, origin.props.style],
  //   });
  // };

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
        <ModalContextProvider>
          <ErrModalProvider>
            <AuthProvider>
              <SubscriptionProvider>
                <Stack>
                  <Stack.Screen name="walkthrought" />
                  <Stack.Screen
                    name="(auth)"
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="(main)"
                    options={{ headerShown: false }}
                  />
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
              </SubscriptionProvider>
            </AuthProvider>
          </ErrModalProvider>
        </ModalContextProvider>
      </PaperProvider>
      {/* <StatusBar style="light" backgroundColor="green" /> */}
    </QueryClientProvider>
  );
}
