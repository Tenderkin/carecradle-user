import AsyncStorage from "@react-native-async-storage/async-storage";
import RadioButtonGroup, { RadioButtonItem } from "expo-radio-button";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RadioButton } from "react-native-paper";
import CustomHeader from "../../components/customHeader";
import CustomButton from "../../components/custombutton";
import { useAuth } from "../../context/authContext";
import { useErrModal } from "../../context/errormodalcontext";
import { useModal } from "../../context/modalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { DeleteAccountApi } from "../../services/calls";

export default function Deleteaccount() {
  const { showError } = useErrModal();
  const { ShowGlobalModal } = useModal();
  const { HandleLogout, profileData } = useAuth();
  const options = [
    "Booking process was complicated",
    "App is difficult to use",
    "Found an alternative service",
    "Prices are too high",
    "I'm not satisfied with customer support",
    "Other (please specify)",
  ];
  const [reason, setReason] = useState("");
  const [otherReason, setOtherReason] = useState("");
  const DeleteAccount = useCustomMutation(DeleteAccountApi, "Login Success");

  useMutationEffect({
    isSuccess: DeleteAccount.isSuccess,
    isError: DeleteAccount.isError,
    onSuccess: async () => {
      const successData = DeleteAccount;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = DeleteAccount.status;
      if (successData?.status === "success" || statusCode === 200) {
        await AsyncStorage.removeItem("nonverifiedtoken");
        await AsyncStorage.removeItem("token");
        router.replace({
          pathname: "/paymentfailed",
          params: { comingFrom: "delete" },
        });
      }
    },
    onError: () => {
      const errorMsg =
        DeleteAccount.error?.response?.data?.message || "Failed to delete!";
      showError(errorMsg);
    },
  });

  const handleDelete = () => {
    if (reason === "Other (please specify)") {
      if (!otherReason) {
        showError("Please write other reason");
        return;
      }
    }
    if (!reason) {
      showError("Please select reason");
      return;
    }
    const data = {
      reason: reason,
    };
    DeleteAccount.mutate(data);
  };

  return (
    <View className="flex-1 bg-background">
      <CustomHeader title={"Delete Account"} />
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
          <View className="p-3 m-3">
            {Platform.OS === "android" ? (
              options.map((item, index) => {
                return (
                  <TouchableOpacity
                    onPress={() => setReason(item)}
                    key={index}
                    className="flex flex-row items-center gap-x-4"
                  >
                    <RadioButton
                      value="first"
                      status={reason === item ? "checked" : "unchecked"}
                      onPress={() => setReason(item)}
                    />
                    <Text className="font-nunitoMedium">{item}</Text>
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
                  setReason(value);
                }}
                radioBackground="#5F47FF"
              >
                {options.map((item, index) => (
                  <RadioButtonItem
                    key={index}
                    value={item}
                    style={{ width: 16, height: 16, borderRadius: 50 }}
                    label={item}
                    radioStyle={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      borderWidth: 2,
                      borderColor: "#5F47FF",
                    }}
                    radioInnerStyle={{
                      borderRadius: 10,
                    }}
                  />
                ))}
              </RadioButtonGroup>
            )}

            {reason === "Other (please specify)" && (
              <View className="my-4">
                <Text className="text-[15px] font-nunitoMedium">
                  Please Specify Here *
                </Text>
                <TextInput
                  className="bg-[#F6F6F6] rounded-lg p-3"
                  style={{ height: 130 }}
                  multiline
                  textAlignVertical="top"
                  placeholder="Type something..."
                  onChangeText={setOtherReason}
                  value={otherReason}
                />
              </View>
            )}
          </View>
          <View className="px-6 pb-5 mt-20">
            <CustomButton
              label={"Delete"}
              loading={DeleteAccount?.isPending}
              onPress={handleDelete}
            />
          </View>
        </ScrollView>

        {/* Button fixed at bottom, outside ScrollView */}

      </KeyboardAvoidingView>
    </View>
  );
}