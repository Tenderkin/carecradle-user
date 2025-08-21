import { Dimensions, Image, Text, View } from "react-native";
import BabyIcon from "../../assets/svgs/baby";
import images from "../../constants/images";

export default function Selectbabycard() {
  const { width } = Dimensions.get("window");
  return (
    <View
      style={{ width: width * 0.7, height: width * 0.32, borderRadius: 10 }}
      className="relative self-center rounded-lg mt-2 bg-[#ECEEFF]"
    >
      <Image
        source={images.selectbabyframe}
        className="w-full h-full rounded-lg"
        resizeMode="cover"
      />
      <View className="absolute top-2 p-3">
        <BabyIcon />
        <Text className="text-white text-[14px] pt-2 pb-5">Baby Name</Text>
        <Text className="text-white text-[13px]">DOB - 12th Jan, 2025</Text>
        <Text className="text-white text-[13px]">AGE - 2 Months Old</Text>
      </View>
    </View>
  );
}
