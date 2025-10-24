import * as Notifications from "expo-notifications";
import { createContext, useContext, useEffect, useRef, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Platform } from "react-native";
import { useAuth } from "./authContext";

const NotificationContext = createContext(undefined);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error(
      "useNotification must be used within a NotificationProvider"
    );
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const { notificationRefetch } = useAuth();
  const [notification, setNotification] = useState(0);
  const [index, setIndex] = useState("");
  const notificationListener = useRef();
  const responseListener = useRef();
  const [badgeCount, setBadgeCount] = useState(0);
  useEffect(() => {
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("🔔 Notification Received: ", notification);
        console.log("badge for testing", notification.request.content.badge);
        setBadgeCount((prev) => {
          const updatedCount = prev + 1;
          Notifications.setBadgeCountAsync(updatedCount);
          return updatedCount;
        });
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener(
        async (response) => {
          console.log(
            "🔔 Notification Response: ",
            JSON.stringify(response, null, 2),
            JSON.stringify(response.notification.request.content.data, null, 2)
          );
          // setIndex(index + 1);
          // Handle the notification response here
          setBadgeCount((prev) => {
            const updatedCount = prev + 1;
            Notifications.setBadgeCountAsync(updatedCount);
            return updatedCount;
          });

          notificationRefetch();
          const token = await AsyncStorage.getItem("token");
          if (Platform.OS === "android") {
            console.log("notification handling for android", response);
            const data = response?.notification?.request?.content?.data;
            if (token) {
              if (data?.type === "give-review") {
                router.navigate({
                  pathname: "/nursereview",
                  params: { dateId: data?.dateId },
                });
              } else {
                router.navigate("/notifications");
              }
            } else {
              router.replace("/(auth)");
            }
          } else {
            const responseData =
              response?.notification?.request?.trigger?.payload;
            if (token) {
              if (responseData?.type === "give-review") {
                router.navigate({
                  pathname: "/nursereview",
                  params: { dateId: responseData?.dateId },
                });
              } else {
                router.navigate("/notifications");
              }
            } else {
              router.replace("/(auth)");
            }
          }
        }
      );

    return () => {
      if (notificationListener.current) {
        Notifications.removeNotificationSubscription(
          notificationListener.current
        );
      }
      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current);
      }
    };
  }, []);
  async function HandleIndex() {
    setIndex("");
    setBadgeCount(0);
    setNotification(0);
    await Notifications.setBadgeCountAsync(0);
  }
  async function Notify() {
    setNotification(notification + 1);
  }

  return (
    <NotificationContext.Provider
      value={{ notification, index, HandleIndex, Notify }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
