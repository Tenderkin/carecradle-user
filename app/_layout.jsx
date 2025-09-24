import { ModalContextProvider } from "@/context/modalcontext";
import { NetworkProvider } from "@/context/NetworkContext";
import { useColorScheme } from "@/hooks/useColorScheme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Dimensions } from "react-native";
import { PaperProvider } from "react-native-paper";
import "react-native-reanimated";
import { ToastProvider } from "react-native-toast-notifications";
import { AuthProvider } from "../context/authContext";
import { ErrModalProvider } from "../context/errormodalcontext";
import { NotificationProvider } from "../context/notifications";
import { SubscriptionProvider } from "../context/subscriptioncontext";
import "../global.css";
export default function RootLayout() {
  const { width } = Dimensions.get("window");
  const colorScheme = useColorScheme();
  const queryClient = new QueryClient();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    inter: require("../assets/fonts/Inter_18pt-Regular.ttf"),
    interMedium: require("../assets/fonts/Inter_18pt-Medium.ttf"),
    interSemiBold: require("../assets/fonts/Inter_18pt-SemiBold.ttf"),
    arvoRegular: require("../assets/fonts/Arvo-Regular.ttf"),
    InterBold: require("../assets/fonts/Inter_18pt-Bold.ttf"),
    // Nunito fonts
    nunitoRegular: require("../assets/fonts/Nunito_18pt-Regular.ttf"),
    nunitoMedium: require("../assets/fonts/Nunito_18pt-Medium.ttf"),
    nunitoSemiBold: require("../assets/fonts/Nunito_18pt-SemiBold.ttf"),
    nunitoBold: require("../assets/fonts/Nunito_18pt-Bold.ttf"),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
        <ToastProvider>
          <NetworkProvider>
            <AuthProvider>
              <NotificationProvider>
                <ModalContextProvider>
                  <ErrModalProvider>
                    <SubscriptionProvider>
                      <Stack>
                        <Stack.Screen
                          name="index"
                          options={{
                            headerShown: false,
                          }}
                        />
                        <Stack.Screen
                          name="onboarding"
                          options={{
                            headerShown: false,
                          }}
                        />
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
                  </ErrModalProvider>
                </ModalContextProvider>
              </NotificationProvider>
            </AuthProvider>
          </NetworkProvider>
        </ToastProvider>
      </PaperProvider>
      <StatusBar style="dark" backgroundColor="white" />
    </QueryClientProvider>
  );
}
