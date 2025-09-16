import { Dimensions, Text, View } from "react-native";
import ArrowIcon from "../../assets/svgs/arrow";
import TransparentArrow from "../../assets/svgs/arrowtranspanet";
import BabyIcon from "../../assets/svgs/baby";
import SectionIcon from "../../assets/svgs/section";
import SheildIcon from "../../assets/svgs/sheild";

export default function Homesectioncard({ title, subtitle }) {
  const { width } = Dimensions.get("window");
  return (
    <View
      className={`relative ${title === "Baby Data" ? "bg-primary" : "bg-[#ECEEFF]"} rounded-lg `}
      style={{
        width: width * 0.42,
        height: width * 0.27,
      }}
    >
      {title === "Baby Data" && (
        <View className="absolute right-0">
          <SectionIcon height={width * 0.27} />
        </View>
      )}
      <View className="absolute top-4 left-3">
        <Text
          className={`font-nunitoSemiBold text-[14px] ${title === "Baby Data" ? "text-white" : "text-black"}`}
        >
          {title}
        </Text>

        <View className="flex flex-row items-center gap-x-2 mt-2">
          {title === "Baby Data" ? (
            <BabyIcon width={15} height={15} />
          ) : (
            <SheildIcon />
          )}
          <Text
            className={`font-nunitoRegular text-[10px] ${title === "Baby Data" ? "text-white" : "text-black"} `}
            style={{ fontSize: 11 }}
          >
            {subtitle}
          </Text>
        </View>
      </View>

      <View className="absolute right-2 bottom-2">
        {title === "Baby Data" ? <TransparentArrow /> : <ArrowIcon />}
      </View>
    </View>
  );
}
