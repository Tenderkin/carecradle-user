import { Entypo, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useFormik } from "formik";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CustomHeader from "../../components/customHeader";
import InputControl from "../../components/customTextInput";
import Custombutton from "../../components/custombutton";
import { KYCValidation } from "../../constants/validations";
import { useAuth } from "../../context/authContext";
import { useErrModal } from "../../context/errormodalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { AddProfielApi } from "../../services/calls";

export default function Index() {
  const { showError } = useErrModal();
  const { type } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { phoneNumber, profileData, token, refetch } = useAuth();
  const [apiErr, setApiErr] = useState("");

  const AddProfile = useCustomMutation(AddProfielApi, ["getProfile", token]);
  useMutationEffect({
    isSuccess: AddProfile.isSuccess,
    isError: AddProfile.isError,
    onSuccess: async () => {
      const successData = AddProfile;
      const statusCode = AddProfile.status;
      console.log("Profile Added", successData);
      if (successData?.status === "success" || statusCode === 200) {
        if (type === "update") {
          // router.back();
          await refetch();
          return;
        } else {
          router.push("/kycverification");
        }
      }
    },
    onError: () => {
      console.log("-0-0-0-00-0-", AddProfile);
      const errorMsg =
        AddProfile.error?.response?.data.message || "Failed to add user!";
      setApiErr(errorMsg);
    },
  });
  const { values, handleSubmit, setFieldValue, errors } = useFormik({
    initialValues: {
      fullName: profileData?.profile?.fullName || "",
      emergencyContactNumber:
        profileData?.profile?.emergencyContactNumber || "",
      aadhaarCard: profileData?.profile?.aadharCardPanCard || "",
      address: profileData?.profile?.address || "",
      emailID: profileData?.profile?.email || "",
    },
    enableReinitialize: true,
    validationSchema: KYCValidation,
    onSubmit: (values) => {
      console.log("errors", errors);
      const formdata = new FormData();
      formdata.append("fullName", values.fullName);
      formdata.append("emergencyContactNumber", values.emergencyContactNumber);
      formdata.append("aadharCardPanCard", values.aadhaarCard);
      formdata.append("address", values.address);
      formdata.append("email", values.emailID);
      AddProfile.mutate(formdata);
      console.log(values);
    },
  });
  return (
    <>
      <CustomHeader title="My Profile" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 120 : 20}
      >
        <ScrollView
          contentContainerStyle={{
            paddingBottom: Platform.OS === "ios" ? 100 : 100,
            paddingTop: 20,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={true}
          className="bg-background"
        >
          <InputControl
            lableName="Full Name"
            placeholder="Enter Full Name"
            important={true}
            value={values.fullName}
            onChangeText={(text) => setFieldValue("fullName", text)}
            error={errors.fullName}
          />
          <InputControl
            lableName="Phone Number"
            placeholder="Enter Phone Number"
            icon={<MaterialIcons name="phone" size={20} color="black" />}
            keyboardType="phone-pad"
            important={true}
            disabled={true}
            value={phoneNumber || profileData?.phoneNumber}
            maxLength={10}
          />
          <InputControl
            lableName="Emergency Contact Number "
            placeholder="Enter Phone Number"
            icon={<MaterialIcons name="phone" size={20} color="black" />}
            value={values.emergencyContactNumber}
            onChangeText={(text) =>
              setFieldValue("emergencyContactNumber", text)
            }
            keyboardType="phone-pad"
            maxLength={10}
            error={errors.emergencyContactNumber}
          />
          <InputControl
            lableName="Aadhaar Card / Pan Card"
            placeholder="Enter Aadhaar Card / Pan Card"
            icon={<FontAwesome name="id-card" size={20} color="black" />}
            important={true}
            value={values.aadhaarCard}
            onChangeText={(text) => setFieldValue("aadhaarCard", text)}
            keyboardType="number-pad"
            // maxLength={12}
            error={errors.aadhaarCard}
          />
          <InputControl
            lableName="Address"
            placeholder="Enter Address"
            icon={<Entypo name="location-pin" size={24} color="black" />}
            important={true}
            value={values.address}
            onChangeText={(text) => setFieldValue("address", text)}
            error={errors.address}
          />
          <InputControl
            lableName="Email ID"
            placeholder="Enter Email ID"
            icon={<FontAwesome name="envelope" size={20} color="black" />}
            important={true}
            value={values.emailID}
            onChangeText={(text) => setFieldValue("emailID", text)}
            error={errors.emailID}
          />
          {apiErr && (
            <Text className="text-red-500 text-center mt-2">{apiErr}</Text>
          )}

          <View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
            <TouchableOpacity
              className="border border-[#5F47FF] rounded-lg p-3 flex-1"
              onPress={() => router.back()}
            >
              <Text className="text-[#5F47FF] text-center">Cancel</Text>
            </TouchableOpacity>
            <Custombutton
              label={
                AddProfile.isPending ? (
                  <ActivityIndicator color={"#ffff"} />
                ) : type === "update" ? (
                  "Update"
                ) : (
                  "Submit"
                )
              }
              onPress={handleSubmit}
              buttonstyles={"flex-1"}
              textstyle={"font-bold text-white"}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}
