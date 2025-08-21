import { router } from "expo-router";
import { Dimensions, Image, Text, View } from "react-native";
import CustomButton from "../../components/custombutton";
import images from "../../constants/images";

export default function PayFail() {
  const { width } = Dimensions.get("window");
  return (
    <View className="flex-1 justify-center  bg-background">
      <Text className="text-2xl font-bold mb-10 text-center">
        Payment Failed!
      </Text>
      <Image
        source={images.payffailed}
        resizeMode="cover"
        style={{ width: width * 0.4, height: width * 0.4 }}
        className="self-center"
      />
      <CustomButton
        label="Retry"
        onPress={() => {
          router.push("/(home)");
        }}
        buttonstyles={"mx-10 mt-20"}
      />
    </View>
  );
}
