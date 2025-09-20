import { LinearGradient } from "expo-linear-gradient";
import { ActivityIndicator, Dimensions, Platform } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect } from "react";
import LogoIcon from "../assets/svgs/logoicon";
export default function Index() {
  const { width } = Dimensions.get("window");

  useEffect(() => {
    async function Check() {
      // optional delay for splash
      await new Promise((resolve) => setTimeout(resolve, 1000));

      try {
        const token = await AsyncStorage.getItem("token");
        const isOnboarded = await AsyncStorage.getItem("onboarded");
        // get last notification response
        const lastResponse =
          await Notifications.getLastNotificationResponseAsync();
        const handleNotificationResponse = async (response) => {
          if (!response) return;
          if (token) {
            if (Platform.OS === "android") {
              const data = response?.notification?.request?.content?.data;
              if (data?.type === "give-review") {
                router.replace({
                  pathname: "/nursereview",
                  params: { dateId: data?.dateId },
                });
              } else {
                router.replace("/notifications");
              }
            } else {
              const payload = response?.notification?.request?.trigger?.payload;
              router.replace("/notifications");
            }
          } else {
            router.replace("/(auth)");
          }
        };

        // handle notification only once
        if (token && lastResponse) {
          const currentNotificationId =
            lastResponse.notification.request.identifier;
          const lastHandledId = await AsyncStorage.getItem(
            "lastHandledNotificationId"
          );

          if (currentNotificationId !== lastHandledId) {
            await AsyncStorage.setItem(
              "lastHandledNotificationId",
              currentNotificationId
            );
            await handleNotificationResponse(lastResponse);
            return; // stop further routing
          }
        }

        // normal onboarding/token flow
        if (!isOnboarded) {
          router.replace("/onboarding");
        } else if (token) {
          router.replace({
            pathname: "/(home)",
            params: { ShowReminderModal: "true" },
          });
        } else {
          router.replace("/(auth)");
        }
      } catch (error) {
        console.error("Splash check error:", error);
        router.replace("/(auth)");
      }
    }

    Check();
  }, []);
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
      {/* <Image
        source={images.logo}
        resizeMode="cover"
        style={{ width: width * 0.38, height: width * 0.4 }}
      /> */}
      <LogoIcon />
      <ActivityIndicator color={"white"} />
    </LinearGradient>
  );
}
