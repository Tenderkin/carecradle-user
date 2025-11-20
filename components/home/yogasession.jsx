import { EvilIcons, Feather } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  Keyboard,
  Linking,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import VideoIcon from "../../assets/svgs/videoicon";
import images from "../../constants/images";
import { useErrModal } from "../../context/errormodalcontext";
import { useModal } from "../../context/modalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { CancelConsulationApi } from "../../services/calls";

export const JoinYogaSession = ({ data, videocall = false, completed }) => {
  const { ShowGlobalModal } = useModal();
  const { showError } = useErrModal()

  const { width } = Dimensions.get("window");
  const [imageError, setImageError] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");


  const startDateTime = videocall
    ? new Date(`${data?.date}T${data?.time}`)
    : new Date(`${data?.date}T${data.startTime}`);

  const now = new Date();
  const isVideoStarted = now > startDateTime


  const CancelMutation = useCustomMutation(CancelConsulationApi, ["videosessions"]);
  useMutationEffect({
    isSuccess: CancelMutation.isSuccess,
    isError: CancelMutation.isError,
    onSuccess: async () => {
      const successData = CancelMutation;
      console.log("success ", successData?.data?.data);
      const statusCode = CancelMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        // Close modal and reset
        setShowCancelModal(false);
        setCancelReason("");
      }
    },
    onError: () => {
      console.log("error status", CancelMutation);
      const errorMsg = CancelMutation.error?.data?.message || "Internal server error";
      showError(errorMsg)

    },
  });

  const handleCancelSubmit = () => {
    Keyboard.dismiss()
    if (!cancelReason.trim()) {
      Alert.alert("Required", "Please provide a reason for cancellation");
      return;
    }

    if (cancelReason.length < 3) {
      Alert.alert("Too short", "Reason must be at least 3 characters long");
      return;
    }

    // Handle the cancellation logic here with the reason
    console.log("Cancellation reason:", cancelReason);

    const payload = {
      id: data?._id,
      reason: cancelReason
    }
    CancelMutation.mutate(payload)



  };

  return (
    <View
      className="self-center mb-7 rounded-lg relative"
      style={{
        width: width - 30,
        height: data?.doctorId?.specialization?.specializationName || data?.doctor === null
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
                      ? `${process.env.EXPO_PUBLIC_BASEURL}${data?.doctor?.doctorImage}`
                      : `${process.env.EXPO_PUBLIC_BASEURL}${data?.instructorImage}`,
                  }}
                  className="w-7 h-7 rounded-lg"
                  resizeMode="cover"
                  onError={() => setImageError(true)}
                />
              )}
            </View>

            <View className="">
              {videocall && data?.doctor === null && (
                <Text className=" text-[16px] font-nunitoMedium">
                  Requested Consulation:
                </Text>
              )}
              <View className="flex-1 flex-row items-center gap-x-2">
                <Text
                  className=" text-[16px] font-nunitoSemiBold"
                  style={{ fontSize: RFValue(12) }}
                >
                  {videocall
                    ? data?.doctor === null
                      ? data?.specializationName
                      : data?.doctor?.doctorName
                    : data?.instructorName}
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
                className={`${!data?.doctorId?.specialization?.specializationName && "mt-4"
                  } flex flex-row items-center flex-wrap gap-x-4`}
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

      {!completed && (
        <View
          className={`absolute w-full bottom-3 left-0 flex flex-row px-3 ${videocall ? "justify-between" : "justify-end"
            }`}
        >
          {videocall && (
            <TouchableOpacity
              onPress={() => {
                ShowGlobalModal(
                  true,
                  "Are You Sure Want To Cancel the Appointment?",
                  "",
                  () => {
                    setShowCancelModal(true);
                  },
                  "Ok",
                  true,
                  () => {
                    setShowCancelModal(true);
                  }
                );
              }}
              className={`bg-primary p-3 self-center rounded-full ${isVideoStarted && "opacity-45"}`}
              disabled={isVideoStarted}

            >
              <Text className="text-white  font-nunitoMedium">
                Cancel Consulation{" "}
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            disabled={data?.doctor === null}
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
            className={` bg-primary p-3 px-5 rounded-full flex flex-row items-center gap-x-3 ${data?.doctor === null && "opacity-45"
              }`}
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
        </View>
      )}

      {completed && videocall && (
        <View
          className={`absolute w-full bottom-3 left-0 flex flex-row px-3 justify-end`}
        >
          <Text className="bg-green-600 text-white p-3 rounded-full font-nunitoMedium">
            Completed
          </Text>
        </View>
      )}

      {/* Cancellation Reason Modal */}
      <Modal
        visible={showCancelModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCancelModal(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-lg p-6 w-[85%] max-w-md">
            <Text className="text-lg font-nunitoBold mb-4">
              Reason for Cancellation
            </Text>

            <TextInput
              className="border border-gray-300 rounded-lg p-3 mb-4 font-nunitoRegular"
              style={{
                minHeight: 100,
                textAlignVertical: "top",
              }}
              multiline
              numberOfLines={4}
              placeholder="Please provide a reason for cancelling the consultation..."
              value={cancelReason}
              onChangeText={setCancelReason}

            />

            <View className="flex-row justify-end gap-x-3">
              <TouchableOpacity
                onPress={() => {
                  setShowCancelModal(false);
                  setCancelReason("");
                }}
                className="bg-gray-200 px-6 py-3 rounded-full"
              >
                <Text className="font-nunitoMedium">Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleCancelSubmit}
                className="bg-primary px-6 py-3 rounded-full"
                disabled={CancelMutation.isPending}
              >
                {
                  CancelMutation.isPending ? <ActivityIndicator size={"small"} color={"white"} /> : <Text className="text-white font-nunitoMedium">Submit</Text>

                }
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};