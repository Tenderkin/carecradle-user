import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { RadioButton } from "react-native-paper";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { AddReviewApi } from "../../services/calls";
import { KeyboardAvoidingView } from "react-native";
import { ScrollView } from "react-native";
import { Platform } from "react-native";
import { useErrModal } from "../../context/errormodalcontext"
export default function Nursereview() {
  const { dateId } = useLocalSearchParams();
  const { showError } = useErrModal()

  const options = [
    "User behavior was good.",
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
      const errorMsg =
        AddReviewMutation.error?.message || "Internal server error";
      // setApiErr(errorMsg);
    },
  });
  return (
    <View className="flex-1 bg-background">
      <CustomHeader title="Nurse Review" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 120 : 50}
      >
        <ScrollView
          contentContainerStyle={{ paddingBottom: 20 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          <View className="p-3 m-3  flex-1 relative">
            {options.map((item, index) => {
              return (
                <TouchableOpacity
                  onPress={() => setReason(item)}
                  key={index}
                  className="flex flex-row items-center gap-x-4"
                >
                  <RadioButton.Android
                    value="first"
                    status={reason === item ? "checked" : "unchecked"}
                    onPress={() => setReason(item)}
                  />
                  <Text className="font-nunitoMedium">{item}</Text>
                </TouchableOpacity>
              );
            })}
            {reason === "Other (please specify)" && (
              <View className="flex flex-row flex-wrap justify-start items-center gap-x-3 mt-3">
                {others.map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index}
                      className={`${otherReason === item ? "bg-primary border-primary" : "bg-[#ECEEFF]"} rounded-full p-3 mb-2`}
                      onPress={() => setOtherReason(item)}
                    >
                      <Text
                        className={`${otherReason === item ? "text-white" : "text-black"} font-nunitoMedium`}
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
                Please Specify Here {reason === "Other (please specify)" && "*"}
              </Text>
              <TextInput
                className="bg-[#F6F6F6] rounded-lg p-3"
                style={{ height: 130 }}
                multiline
                textAlignVertical="top"
                placeholder="Type something..."
              />
            </View>
            <View className="px-6 pb-5 mt-20">
              <Custombutton
                label={"Continue"}
                onPress={() => {
                  if (!reason) {
                    showError("Please select reason")
                    return;
                  }
                  if (reason === "Other (please specify)" && !otherReason) {
                    showError("Please select reason")
                    return;
                  }
                  const data = {
                    reviewText:
                      reason === "Other (please specify)" ? otherReason : reason,
                  };

                  AddReviewMutation.mutate({ id: dateId, data: data });
                }}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
