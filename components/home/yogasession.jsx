import { EvilIcons, Feather } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  Linking,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import VideoIcon from "../../assets/svgs/videoicon";
import images from "../../constants/images";
import { useModal } from "../../context/modalcontext";

export const JoinYogaSession = ({ data, videocall = false, completed }) => {
  const { ShowGlobalModal } = useModal();

  const { width } = Dimensions.get("window");
  console.log("doctor image", data?.doctorImage)
  const [imageError, setImageError] = useState(false);
  return (
    <View
      className="self-center mb-7 rounded-lg relative"
      style={{
        width: width - 30,
        height: data?.doctorId?.specialization?.specializationName
          ? width * 0.56
          : width * 0.45,
      }}
    >
      <Image
        source={videocall ? images.video : images.videocall}
        className="w-full h-full rounded-lg"
        resizeMode="cover"
      />
      <View className="absolute flex flex-row items-start  top-3 left-3 gap-x-3">
        <VideoIcon />
        <View>
          <Text className="text-[15px] font-nunitoMedium">
            {videocall
              ? "Your Video Consultation Is Scheduled"
              : "Join Our Yoga Session"}
          </Text>
          <View className="flex flex-row  items-start gap-x-4 mt-6">
            <View className="w-10 h-7">

              {imageError ? (
                <EvilIcons name="user" size={32} color="black" />
              ) : (
                <Image
                  source={{
                    uri: videocall
                      ? `${process.env.EXPO_PUBLIC_BASEURL}${data?.doctorImage}`
                      : `${process.env.EXPO_PUBLIC_BASEURL}${data?.instructorImage}`,
                  }}
                  className="w-7 h-7 rounded-lg"
                  resizeMode="cover"
                  onError={() => setImageError(true)}
                />
              )}
            </View>


            <View className="">
              <View className="flex-1 flex-row items-center gap-x-2">
                <Text
                  className=" text-[16px] font-nunitoSemiBold"
                  style={{ fontSize: RFValue(12) }}
                >
                  {videocall ? data?.doctorName : data?.instructorName}
                </Text>
                {data?.doctorId?.experience && (
                  <Text
                    style={{
                      fontSize: RFValue(10),
                    }}
                  >
                    (Exp: {data?.doctorId?.experience}Y)
                  </Text>
                )}
              </View>
              {data?.doctorId?.specialization?.specializationName && (
                <>
                  <Text
                    className="text-[16px]  text-wrap word-wrap   font-nunitoMedium mt-2"
                    style={{ fontSize: RFValue(11) }}
                    numberOfLines={2}

                    ellipsizeMode="tail"
                  >
                    Speclization :{" "}
                  </Text>
                  <Text
                    className="text-[16px] flex-1 text-wrap word-wrap   font-nunitoMedium my-2"
                    style={{ fontSize: RFValue(11) }}
                    numberOfLines={2}

                    ellipsizeMode="tail"
                  >

                    {data?.doctorId?.specialization?.specializationName}
                  </Text>
                </>
              )}

              <View

                className={`${!data?.doctorId?.specialization?.specializationName && "mt-4"} flex flex-row items-center flex-wrap gap-x-4`}
              >
                <Text
                  className="text-[15px] font-nunitoMedium"
                  style={{ fontSize: RFValue(11) }}
                >
                  Date: {data?.date}
                </Text>
                <Text
                  className="text-[15px] font-nunitoMedium"
                  style={{ fontSize: RFValue(11) }}
                >
                  Time: {videocall ? data?.time : data?.startTime}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/*button*/}

      {!completed && <View
        className={`absolute w-full bottom-3 left-0 flex flex-row px-3 ${videocall ? "justify-between" : "justify-end"
          }`}
      >

        {videocall && <TouchableOpacity onPress={() => {
          ShowGlobalModal(
            true, // show modal
            "Are You Sure Want To Cancel the Appointment ? ", // title
            "", // description
            () => { }, // event when pressing Yes,
            "Ok",
            true,
            () => { },
          );
        }} className=" bg-[#FF3B30] p-3 self-center rounded-full">
          <Text className="text-white  font-nunitoMedium">Cancel Consulation </Text>
        </TouchableOpacity>}
        <TouchableOpacity
          onPress={() => {
            const startDateTime = videocall
              ? new Date(`${data.date}T${data?.time}`)
              : new Date(`${data.date}T${data.startTime}`);

            const now = new Date();

            if (now < startDateTime) {
              Alert.alert("Not yet!", "The session has not started yet.");
              return;
            }
            Linking.openURL(data?.zoomLink);
          }}
          className={` bg-primary p-3 px-5 rounded-full flex flex-row items-center gap-x-3`}
        >
          <Text
            className="text-white font-nunitoMedium"
            style={{ fontSize: RFValue(11) }}
          >
            Join Now
          </Text>
          <View className="border-white border rounded-full p-1">
            <Feather name="arrow-right" size={17} color="white" />
          </View>
        </TouchableOpacity>
      </View>}

      {completed && videocall && <View
        className={`absolute w-full bottom-3 left-0 flex flex-row px-3 justify-end`}
      >
        <Text className="bg-green-500 text-white p-3 rounded-full font-nunitoMedium">Completed</Text>
      </View>}



    </View>
  );
};
