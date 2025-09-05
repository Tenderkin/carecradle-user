import { router, useLocalSearchParams } from "expo-router";
import { Dimensions, Image, Text, View } from "react-native";
import CustomButton from "../../components/custombutton";
import images from "../../constants/images";

export default function Paymentsuccess() {
  const { comingFrom } = useLocalSearchParams();
  const { width } = Dimensions.get("window");
  return (
    <View className="flex-1 justify-center  bg-background">
      <Text className="text-2xl font-bold px-10 mb-10 text-center">
        {comingFrom === "slotupdate"
          ? "Thanks! We’ve received your request to update the slot time."
          : comingFrom === "review"
            ? "Your review successfully submitted!"
            : "Payment Successfully Done!"}
      </Text>
      <Image
        source={
          comingFrom === "slotupdate"
            ? images.slotupdated
            : comingFrom === "review"
              ? images.nursereview
              : images.paysuccess
        }
        resizeMode="cover"
        style={{ width: width * 0.7, height: width * 0.7 }}
        className="self-center"
      />
      {comingFrom === "slotupdate" && (
        <Text className="text-center px-10 mt-10">
          It will be updated with in 48 hours.
        </Text>
      )}
      <CustomButton
        label="Go to Home"
        onPress={() => {
          router.navigate("/(home)");
        }}
        buttonstyles={"mx-10 mt-20"}
      />
    </View>
  );
}
