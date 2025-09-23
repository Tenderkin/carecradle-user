import { router, useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect } from "react";
import { BackHandler, Dimensions, Text, View } from "react-native";
import CryingBabyIcon from "../../assets/svgs/crying-baby 1 1";
import CustomButton from "../../components/custombutton";

export default function PayFail() {
  const { comingFrom, cancelled } = useLocalSearchParams();
  const { width } = Dimensions.get("window");
  const navigation = useNavigation();

  useEffect(() => {
    // 🚫 Disable iOS swipe + back arrow
    navigation.setOptions({
      gestureEnabled: false,
      headerBackVisible: false,
    });

    // 🚫 Block Android hardware back button
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        return true; // prevent default behavior (going back)
      }
    );

    return () => backHandler.remove();
  }, [navigation]);
  return (
    <View className="flex-1 justify-center  bg-background">
      <Text className="text-2xl font-nunitoBold mb-10 text-center">
        {comingFrom === "logout"
          ? "You are successfully logged out!"
          : comingFrom === "delete"
            ? "Your Account is Successfully Deleted"
            : cancelled === "true"
              ? "Your Subscription Cancelled"
              : "Payment Failed!"}
      </Text>
      <View className="self-center">
        <CryingBabyIcon />
      </View>
      <CustomButton
        label={
          comingFrom === "logout" || comingFrom === "delete"
            ? "Go to Login Screen"
            : cancelled === "true"
              ? "Go to Home Screen"
              : "Retry"
        }
        onPress={() => {
          if (comingFrom === "logout" || comingFrom === "delete") {
            router.replace("/(auth)");
          } else {
            router.replace("/(home)");
          }
        }}
        buttonstyles={"mx-10 mt-20"}
      />
    </View>
  );
}
