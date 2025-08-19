import Feather from "@expo/vector-icons/Feather";
import { router, Stack } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CustomHeader({ title }) {
  const insets = useSafeAreaInsets();
  return (
    <Stack.Screen
      options={{
        header: () => {
          return (
            <View
              style={{ paddingTop: insets.top + 15 }}
              className="px-5 flex flex-row items-center gap-x-3"
            >
              <TouchableOpacity
                className="bg-[#ECEEFF] p-2 rounded-full"
                onPress={() => {
                  if (router.canGoBack()) {
                    router.back();
                  } else {
                    router.replace("/(home)");
                  }
                }}
              >
                <Feather name="chevron-left" size={24} color="black" />
              </TouchableOpacity>
              <Text className="font-bold text-[16px]">{title}</Text>
            </View>
          );
        },
      }}
    />
  );
}
