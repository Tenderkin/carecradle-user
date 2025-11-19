import { EvilIcons } from "@expo/vector-icons";
import RadioButtonGroup, { RadioButtonItem } from "expo-radio-button";
import { router } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RadioButton } from "react-native-paper";
import StarIcon from "../../assets/svgs/starIcon";
import { useErrModal } from "../../context/errormodalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { AddReviewApi } from "../../services/calls";
import Custombutton from "../custombutton";

export default function NurseReviewModal({
  isModalVisible,
  onclose,
  image,
  name,
  otp,
  dateId,
}) {
  const { height } = Dimensions.get("window");
  const [rating, setRating] = useState(-1);
  const [imageError, setImageError] = useState(false);
  const { showError } = useErrModal();
  const [err, setErr] = useState("")
  const options = [
    "Nurse behavior was good.",
    "Language beerier.",
    "Not following instructions.",
    "Bad behavior",
    "Other (please specify)",
  ];
  const others = [
    "Very caring",
    "Seemed distracted",
    "Highly professional",
    "Friendly and kind",
    "Gentle and patient",
    "Didn’t follow instructions",
  ];
  const [reason, setReason] = useState("");
  const [otherReason, setOtherReason] = useState("");
  const [otherText, setOtherText] = useState("")

  const AddReviewMutation = useCustomMutation(AddReviewApi, "todaybookings");
  useMutationEffect({
    isSuccess: AddReviewMutation.isSuccess,
    isError: AddReviewMutation.isError,
    onSuccess: async () => {
      const successData = AddReviewMutation;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = AddReviewMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        router.replace({
          pathname: "/paymentsuccess",
          params: { comingFrom: "review" },
        });
      }
    },
    onError: () => {
      console.log("nurse modal error", AddReviewMutation);
      const errorMsg =
        AddReviewMutation.error?.response?.data?.message ||
        "Internal server error";
      // setApiErr(errorMsg);
      setErr(errorMsg);
    },
  });
  return (
    <Modal
      visible={isModalVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={onclose}
    >
      <View
        className="flex-1 justify-center items-center"
        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      >
        <Pressable onPress={onclose} className="absolute w-full h-full" />

        {/* Modal content */}
        <Pressable onPress={() => { }} className="w-[95%]">
          <View
            className="bg-white mx-4 p-6 rounded-md "
            style={{
              width: "95%",
              maxHeight: height * 0.8,
            }}
          >
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              <View>
                <View className="flex flex-row  justify-between items-start gap-x-2">
                  <View className="flex flex-row items-start gap-x-4 ">
                    {imageError ? (
                      <EvilIcons name="user" size={36} color="black" />
                    ) : (
                      <Image
                        source={{
                          uri: `${process.env.EXPO_PUBLIC_BASEURL}${image}`,
                        }}
                        className="w-10 h-10 rounded-full"
                        resizeMode="cover"
                        onError={() => setImageError(true)}
                      />
                    )}
                    <View className="">
                      <Text
                        className="text-[15px] font-nunitoMedium flex-wrap"
                        numberOfLines={1} // 👈 limit to 1 line
                        ellipsizeMode="tail"
                      >
                        {name?.length > 20 ? name.slice(0, 15) + "..." : name}
                      </Text>
                      <View className="flex flex-row items-center px-1 py-3 gap-x-2">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <TouchableOpacity
                            key={index}
                            onPress={() => {
                              setRating(index)
                              setErr("")
                            }
                            }
                          >
                            <StarIcon
                              color={index <= rating ? "#5F47FF" : "#D1D1D1"}
                            />
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  </View>
                  <View>
                    <Text className="text-[#4F4F4F] font-nunitoMedium text-[14px]">
                      Check Out OTP:
                    </Text>
                    <Text
                      className="text-[#4225AE] font-semibold "
                      style={{
                        fontSize: 30,
                      }}
                    >
                      {otp || "0000"}
                    </Text>
                  </View>
                </View>
                <View className="p-3 m-3 ">
                  {Platform.OS === "android" ? (
                    options.map((item, index) => {
                      return (
                        <TouchableOpacity
                          onPress={() => {
                            setReason(item)
                            setErr("")
                          }}
                          key={index}
                          className="flex flex-row items-center gap-x-4"
                        >
                          <RadioButton
                            value="first"
                            status={reason === item ? "checked" : "unchecked"}
                            onPress={() => {
                              setReason(item)
                              setErr("")
                            }}
                          />
                          <Text>{item}</Text>
                        </TouchableOpacity>
                      );
                    })
                  ) : (
                    <RadioButtonGroup
                      containerStyle={{
                        marginBottom: 10,
                        flexDirection: "col",
                        gap: 25,
                      }}
                      name="reason"
                      selected={reason}
                      onSelected={(value) => {
                        setReason(value)
                        setErr("")
                      }}
                      radioBackground="#5F47FF"
                    >
                      {options.map((item, index) => (
                        <RadioButtonItem
                          key={index}
                          value={item}
                          style={{ width: 16, height: 16, borderRadius: 50 }}
                          label={item} // simple
                          radioStyle={{
                            width: 20,
                            height: 20,
                            borderRadius: 10, // outer circle
                            borderWidth: 2,
                            borderColor: "#5F47FF",
                          }}
                          radioInnerStyle={{
                            borderRadius: 10, // inner dot
                          }}
                        // OR if you want custom label styling:
                        // label={<Text style={{ marginLeft: 10 }}>{item}</Text>}
                        />
                      ))}
                    </RadioButtonGroup>
                  )}
                  {reason === "Other (please specify)" && (
                    <View className="flex flex-row flex-wrap justify-start items-center gap-x-3 mt-3">
                      {others.map((item, index) => {
                        return (
                          <TouchableOpacity
                            key={index}
                            className={`${otherReason === item ? "bg-primary border-primary" : "bg-[#ECEEFF]"} rounded-full p-3 mb-2`}
                            onPress={() => {
                              setOtherReason(item)
                              setErr("")
                            }
                            }
                          >
                            <Text
                              className={`${otherReason === item ? "text-white" : "text-black"}`}
                            >
                              {item}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  )}
                  <View className="my-4">
                    <Text className="text-[15px] font-nunitoMedium">
                      Please Specify Here{" "}
                      {reason === "Other (please specify)" && "*"}
                    </Text>
                    <TextInput
                      className="bg-[#F6F6F6] rounded-lg p-3"
                      style={{ height: 130 }}
                      multiline
                      textAlignVertical="top"
                      placeholder="Type something..."
                      value={otherText}
                      onChangeText={(val) => {
                        setOtherText(val)
                        setErr("")
                      }}
                    />
                  </View>
                  {
                    err && <Text className="text-red-500 self-center font-nunitoMedium">{err}</Text>
                  }
                  <View className="mt-7 w-full self-center">
                    <Custombutton
                      label={"Submit"}
                      loading={AddReviewMutation?.isPending}
                      onPress={() => {
                        const data = {
                          rating: rating + 1,
                          reviewText:
                            reason === "Other (please specify)"
                              ? otherReason ? otherReason : otherText
                              : reason,
                        };
                        console.log(data)

                        if (rating < 0) {
                          setErr("Please give rating");
                          return;
                        }
                        if (!reason) {
                          setErr("Please specify the reason");
                          return;
                        }

                        AddReviewMutation.mutate({ id: dateId, data: data });
                      }}
                    />
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </Pressable>
      </View>
    </Modal>
  );
}
