import { Dimensions, Text, View } from "react-native";
import SheildIcon from "../../assets/svgs/sheild";
import SlotSVG from "../../assets/svgs/update";

export default function Homesectioncard({ title, subtitle }) {
  const { width } = Dimensions.get("window");
  return (
    <View className="relative">
      <SlotSVG />
      <View className="absolute top-4 left-3">
        <Text className="font-nunitoSemiBold text-[14px]">{title}</Text>
        <View className="flex flex-row items-center gap-x-2 mt-2">
          <SheildIcon />
          <Text
            className={`font-nunitoRegular text-[10px]`}
            style={{ fontSize: 10 }}
          >
            {subtitle}
          </Text>
        </View>
      </View>
    </View>
  );
}
