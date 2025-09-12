import { Feather } from "@expo/vector-icons";
import {
    Dimensions,
    Image,
    Linking,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import VideoIcon from "../../assets/svgs/videoicon";
import images from "../../constants/images";

export const JoinYogaSession = ({ data, videocall = false }) => {
  const { width } = Dimensions.get("window");
  return (
    <View
      className="self-center mb-7 rounded-lg relative"
      style={{ width: width - 30, height: width * 0.45 }}
    >
      <Image
        source={videocall ? images.video : images.videocall}
        className="w-full h-full rounded-lg"
        resizeMode="cover"
      />
      <View className="absolute flex flex-row items-start top-3 left-3 gap-x-3">
        <VideoIcon />
        <View>
          <Text className="text-[14px] font-nunitoMedium">
            {videocall
              ? "Your Video Consultation Is Scheduled"
              : "Join Our Yoga Session"}
          </Text>
          <View className="flex flex-row items-start gap-x-4 mt-6">
            <Image
              source={{
                uri: videocall
                  ? `${process.env.EXPO_PUBLIC_BASEURL}${data?.doctorImage}`
                  : `${process.env.EXPO_PUBLIC_BASEURL}${data?.instructorImage}`,
              }}
              className="w-7 h-7 rounded-lg"
              resizeMode="cover"
            />

            <View>
              <Text className="text-[14px] font-nunitoMedium">
                {videocall ? data?.doctorName : data?.instructorName}
              </Text>
              <View className="mt-4 flex flex-row items-center flex-wrap gap-x-4">
                <Text className="text-[13px] font-nunitoRegular">
                  Date: {data?.date}
                </Text>
                <Text className="text-[13px] font-nunitoRegular">
                  Time: {videocall ? data?.time : data?.startTime}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
      {/*button*/}
      <TouchableOpacity
        onPress={() => {
          Linking.openURL(data?.zoomLink);
        }}
        className="absolute bottom-0 right-6 bg-primary p-3 rounded-full flex flex-row items-center gap-x-3"
      >
        <Text className="text-white font-nunitoMedium">Join Now</Text>
        <View className="border-white border rounded-full p-1">
          <Feather name="arrow-right" size={17} color="white" />
        </View>
      </TouchableOpacity>
    </View>
  );
};
