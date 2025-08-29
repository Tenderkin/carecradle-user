import { router } from "expo-router";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import BabyIcon from "../../assets/svgs/baby";
import images from "../../constants/images";
export const ActiveSubscriptionCard = ({ data }) => {
  const { width } = Dimensions.get("window");
  return (
    <View className="self-center my-3 mb-4 relative">
      <View
        className="self-center"
        style={{ width: width - 50, height: width * 0.5 }}
      >
        <Image
          source={images.activesub}
          className="w-full h-full relative"
          resizeMode="cover"
        />
        <View className="absolute  left-3" style={{ top: 24 }}>
          <Text className="font-interMedium text-[16px]">
            Active Subscription
          </Text>
          <Text className="py-2 text-[14px] text-gray-700">
            {data?.carePackage}: {data?.hours} hrs
          </Text>
          <Text className="pb-2 text-[13px] text-gray-700">
            Slot: {data?.timeSlot}{" "}
          </Text>
        </View>
        <View className="absolute top-2 right-3 flex flex-col items-end">
          {/* <Text className="text-[14px] underline">Days Paused</Text> */}
          <View className="mt-4 flex flex-row gap-x-2">
            <View className="items-start">
              <Text className="text-[#4225AE] font-bold">
                {data?.daysPaused}
              </Text>
              <TouchableOpacity>
                <Text className="text-[12px]">days paused</Text>
              </TouchableOpacity>
            </View>
            <View className="items-start">
              <Text className="text-[#4225AE] font-bold">{data?.daysLeft}</Text>
              <Text className="text-[12px]">days left</Text>
            </View>
          </View>
        </View>
        <View className="absolute bottom-4 flex-1 flex-row items-center justify-center self-center px-3 gap-x-2">
          <TouchableOpacity
            className="border-[1px] border-primary p-3 rounded-md "
            onPress={() => {
              router.push({
                pathname: "/pausesubscription",
                params: { id: data?.subscriptionId },
              });
            }}
          >
            <Text className="text-primary text-center font-interMedium">
              Pause Subscription
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="bg-primary p-3 rounded-md "
            onPress={() => router.push("/videoconsultation")}
          >
            <Text className="font-interMedium text-white">
              Video Consultation
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View
        className="flex flex-row items-center gap-x-2 bg-[#C2DCFF] absolute -top-3 px-2 py-1"
        style={{
          backgroundColor: "#C2DCFF",
          borderRadius: 50,
        }}
      >
        <BabyIcon />
        <Text>{data?.babyName}</Text>
      </View>
    </View>
  );
};
