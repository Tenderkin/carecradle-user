import { ModalContextProvider } from "@/context/modalcontext";
import { useColorScheme } from "@/hooks/useColorScheme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Dimensions, Image } from "react-native";
import { PaperProvider } from "react-native-paper";
import "react-native-reanimated";
import { ToastProvider } from "react-native-toast-notifications";
import images from "../constants/images";
import { AuthProvider } from "../context/authContext";
import { ErrModalProvider } from "../context/errormodalcontext";
import { NotificationProvider } from "../context/notifications";
import { SubscriptionProvider } from "../context/subscriptioncontext";

import { NetworkProvider } from "@/context/NetworkContext";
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
  useEffect(() => {
    async function Check() {
      const token = await AsyncStorage.getItem("token");
      const isOnboarded = await AsyncStorage.getItem("onboarded");
      console.log("isOnboarded", isOnboarded);
      console.log("totktktjothj kgihtik ghktrhktj hjkhg", token);
      if (isOnboarded) {
        if (token) {
          router.replace({
            pathname: "/(home)",
            params: { ShowReminderModal: "true" },
          });
        } else {
          router.replace("/(auth)");
        }
        return;
      } else {
        router.replace("/onboarding");
      }
    }
    Check();
  }, []);
  if (!loaded) {
    // Async font loading only occurs in development.
    return (
      <LinearGradient
        colors={["#6388FF", "#5F47FF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
        }}
      >
        <Image
          source={images.logo}
          resizeMode="cover"
          style={{ width: width * 0.38, height: width * 0.4 }}
        />
        <ActivityIndicator color={"white"} />
      </LinearGradient>
    );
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
      {/* <StatusBar style="light" backgroundColor="green" /> */}
    </QueryClientProvider>
  );
}
