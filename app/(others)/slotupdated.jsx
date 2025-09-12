import { Dimensions, Image, Text, View } from "react-native";
import CustomButton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import images from "../../constants/images";

export default function Slotupdated() {
  const { width } = Dimensions.get("window");
  return (
    <View className="flex-1 bg-background">
      <CustomHeader />
      <View className="flex-1 justify-center">
        <Text className="text-2xl font-nunitoMedium text-center mx-20">
          "Thanks! We’ve received your request to update the slot time."
        </Text>
        <Image
          source={images.slotupdated}
          style={{ width: width * 0.8, height: width * 0.8 }}
          className="self-center"
          resizeMode="cover"
        />
        <Text className="text-center text-[#4F4F4F] text-lg my-3 font-nunitoRegular">
          It will be updated with in 48 hours.
        </Text>
        <CustomButton label="Back to Home" buttonstyles={"mt-20 mx-10"} />
      </View>
    </View>
  );
}
