import { Ionicons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
import { router, Stack } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CustomHeader({
  title,
  notification,
  handlingroute,
  route,
  notficationCount,
}) {
  const insets = useSafeAreaInsets();
  return (
    <Stack.Screen
      options={{
        header: () => {
          return (
            <View
              style={{
                paddingTop: insets.top + 15,
                justifyContent: "space-between",
                backgroundColor: "#f8f8ff",
              }}
              className="px-5 flex flex-row items-center justify-between gap-x-3"
            >
              <View className="flex flex-row items-center gap-x-3">
                <TouchableOpacity
                  className="bg-[#ECEEFF] p-2 rounded-full"
                  onPress={() => {
                    if (route) {
                      route();
                    } else if (handlingroute) {
                      handlingroute();
                    } else {
                      if (router.canGoBack()) {
                        router.back();
                      } else {
                        router.replace("/(home)");
                      }
                    }
                  }}
                >
                  <Feather name="chevron-left" size={24} color="black" />
                </TouchableOpacity>
                {title && (
                  <Text
                    className="font-nunitoMedium text-[16px]"
                    style={{
                      fontFamily: "nunitoMedium",
                    }}
                  >
                    {title}
                  </Text>
                )}
              </View>
              {notification && (
                <TouchableOpacity
                  className="relative"
                  onPress={() => router.navigate("/notifications")}
                >
                  <Ionicons
                    name="notifications-sharp"
                    size={26}
                    color="black"
                  />
                  {notficationCount > 0 && (
                    <View
                      className="bg-gray-400  rounded-full absolute -top-2 p-0 right-0"
                      style={{
                        paddingHorizontal: 4,
                        top: 0,
                      }}
                    >
                      <Text className="text-xs text-white">
                        {notficationCount}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              )}
            </View>
          );
        },
      }}
    />
  );
}
