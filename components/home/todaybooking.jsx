import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";
import MingNurseIcon from "../../assets/svgs/mingcute_nurse";

export const TodayBookingCard = ({ data }) => {
  return (
    <View className="bg-[#ECEEFF] p-4  mb-10 rounded-lg flex flex-row justify-between relative">
      <View className="mt-4">
        <Image
          source={{
            uri: `${process.env.EXPO_PUBLIC_BASEURL}${data?.nurseImage}`,
          }}
          className="w-7 h-7 rounded-full"
          resizeMode="cover"
        />
      </View>
      <View>
        <Text className="text-[14px] font-interMedium">{data?.nurseName}</Text>
        <Text className="mt-3 text-gray-700 font-interRegular">
          Service - {data?.service}
        </Text>
        <View className="flex flex-row items-center gap-x-3 mt-7">
          <MingNurseIcon />
          <Text className="font-interRegular">Exp: {data?.experience}</Text>
        </View>
      </View>
      <View>
        <TouchableOpacity className="bg-primary p-2 px-3 rounded-full">
          <Text className="text-white font-interRegular">{data?.timeSlot}</Text>
        </TouchableOpacity>
        <View className="flex flex-row items-center gap-x-3 mt-8">
          <View className="bg-primary px-[6px] py-[4px] rounded-full">
            <FontAwesome name="phone" size={17} color="white" />
          </View>
          <Text className="text-primary font-interRegular">
            +91 {data?.phone}
          </Text>
        </View>
      </View>
      <View className="flex flex-row items-center absolute -top-3 px-2 -left-4 bg-[#C2C6FF] rounded-full gap-x-2 p-2 transform -rotate-12">
        <AntDesign name="star" size={15} color="black" />
        <Text>{data?.rating || 5}</Text>
      </View>
    </View>
  );
};
