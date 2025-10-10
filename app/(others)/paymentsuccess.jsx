import { router, useLocalSearchParams } from "expo-router";
import { Dimensions, Image, Text, View } from "react-native";
import ReviewSvgIcon from "../../assets/svgs/reviewsvg";
import SimilingBabyIcon from "../../assets/svgs/smiling-baby";
import CustomButton from "../../components/custombutton";
import images from "../../constants/images";

export default function Paymentsuccess() {
  const { comingFrom, reqId } = useLocalSearchParams();
  const { width } = Dimensions.get("window");
  return (
    <View className="flex-1 justify-center  bg-background">
      <Text className="text-2xl font-nunitoBold px-10 mb-10 text-center">
        {comingFrom === "slotupdate"
          ? "Thanks! We’ve received your request to update the slot time."
          : comingFrom === "review"
            ? "Your review successfully submitted!"
            : "Payment Successfully Done!"}
      </Text>
      {reqId && (
        <Text className="text-primary font-nunitoMedium text-center mb-3 text-[16px]">
          Request ID: {reqId}
        </Text>
      )}
      {comingFrom === "slotupdate" ? (
        <Image
          source={images.slotupdated}
          resizeMode="cover"
          style={{ width: width * 0.7, height: width * 0.7 }}
          className="self-center"
        />
      ) : (
        <View className="self-center">
          {comingFrom === "review" ? <ReviewSvgIcon /> : <SimilingBabyIcon />}
        </View>
      )}
      {comingFrom === "slotupdate" && (
        <Text className="text-center px-10 mt-10">
          It will be updated with in 48 hours.
        </Text>
      )}
      <CustomButton
        label="Go to Home Screen"
        onPress={() => {
          if (comingFrom === "Payment") {
            router.replace({
              pathname: "/(home)",
              params: { comingFrom: "paymentSuccess" },
            });
          } else {
            router.replace("/(home)");
          }
        }}
        buttonstyles={"mx-10 mt-20 py-4"}
      />
    </View>
  );
}
