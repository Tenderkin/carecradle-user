import {
  Entypo,
  FontAwesome,
  FontAwesome6,
  MaterialIcons,
} from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomHeader from "../../components/customHeader";
import InputControl from "../../components/customTextInput";
import Custombutton from "../../components/custombutton";
import { KYCValidation } from "../../constants/validations";
import { useAuth } from "../../context/authContext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { AddProfielApi } from "../../services/calls";

export default function Index() {
  const { type, phoneNum } = useLocalSearchParams();
  const { profileData, refetch, coards, RemoveAddress } = useAuth();
  const [apiErr, setApiErr] = useState("");
  const [coardsError, setCoardsError] = useState(false);


  const AddProfile = useCustomMutation(AddProfielApi, ["getProfile"]);

  
  useMutationEffect({
    isSuccess: AddProfile.isSuccess,
    isError: AddProfile.isError,
    onSuccess: async () => {
      const successData = AddProfile;
      const statusCode = AddProfile.status;
      console.log("Profile Added", successData);
      if (successData?.status === "success" || statusCode === 200) {
        setCoardsError(false);
        if (type === "update") {
          await refetch();
          router.back();
          return;
        } else {
          console.log("phoneNum", phoneNum);
          router.navigate({
            pathname: "/kycverification",
            params: { phoneNumber: phoneNum },
          });
          // await RemoveAddress();
        }
        AddProfile.reset();
      }
    },
    onError: () => {
      console.log("-0-0-0-00-0-", AddProfile);
      const errorMsg =
        AddProfile.error?.response?.data.message || "Internal server error";
      setApiErr(errorMsg);
    },
  });
  const { values, handleSubmit, setFieldValue, errors, resetForm,touched } = useFormik({
    initialValues: {
      fullName: profileData?.profile?.fullName || "",
      emergencyContactNumber:
        profileData?.profile?.emergencyContactNumber || "",
      aadhaarCard: profileData?.profile?.aadharCardPanCard || "",
      address: coards?.address || profileData?.profile?.address || "",
      emailID: profileData?.profile?.email || "",
    },
    enableReinitialize: type === "update" ? true : false,
    validationSchema: KYCValidation,
    onSubmit: (values) => {
      console.log("form values");
      setApiErr("");
      Keyboard.dismiss();
      console.log("errors", errors);
      if (type !== "update" && !coards.lat && !coards.long) {
        setCoardsError(true);
        return;
      }
      const formdata = new FormData();
      formdata.append("fullName", values.fullName);
      formdata.append("emergencyContactNumber", values.emergencyContactNumber);
      formdata.append("aadharCardPanCard", values.aadhaarCard);
      formdata.append("address", values.address);
      formdata.append("email", values.emailID);
      formdata.append("latitude", coards?.lat || profileData?.latitude);
      formdata.append("longitude", coards?.long || profileData?.longitude);
      AddProfile.mutate(formdata);
      console.log(values);
    },
  });

  useEffect(() => {
    if (coards?.address) {
      setFieldValue("address", coards.address);
    }
  }, [coards]);
  return (
    <>
      <CustomHeader
        title="My Profile"
        handlingroute={() => {
          if (phoneNum) {
            router.replace("/(auth)");
          } else {
            router.back();
          }
        }}
      />
      <SafeAreaView className="flex-1 bg-background" edges={["right", "left"]}>
        <KeyboardAvoidingView
          style={{ flex: 1, backgroundColor: "#f8f8ff", paddingBottom: 20 }}
          className="bg-background"
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={10}
        >
          <ScrollView
            contentContainerStyle={{
              paddingBottom: Platform.OS === "ios" ? 10 : 0,
              paddingTop: 20,
              backgroundColor: "#f8f8ff",
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={true}
          >
            <InputControl
              lableName="Full Name"
              placeholder="Enter Full Name"
              important={true}
              value={values.fullName}
              onChangeText={(text) => setFieldValue("fullName", text)}
              error={errors.fullName && touched?.fullName ? errors?.fullName:"" }
            />
            <InputControl
              lableName="Phone Number"
              placeholder="Enter Phone Number"
              icon={<MaterialIcons name="phone" size={20} color="black" />}
              keyboardType="phone-pad"
              important={true}
              disabled={true}
              value={phoneNum || profileData?.phoneNumber}
              maxLength={10}
              add={true}
            />
            <Text className="font-nunitoRegular mx-5 mb-3">
              *Your Registered Phone Number Can’t be Changed.
            </Text>
            <InputControl
              lableName="Emergency Phone Number "
              placeholder="Enter Phone Number"
              icon={<MaterialIcons name="phone" size={20} color="black" />}
              value={values.emergencyContactNumber}
              onChangeText={(text) => {
                const digitsOnly = text.replace(/[^0-9]/g, ""); // remove anything not 0-9

                setFieldValue("emergencyContactNumber", digitsOnly);
              }}
              keyboardType="phone-pad"
              maxLength={10}
              error={errors.emergencyContactNumber && touched?.emergencyContactNumber ? errors?.emergencyContactNumber:""}
              add={true}
            />
            <InputControl
              lableName="Aadhaar Card / Pan Card"
              placeholder="Enter Aadhaar Card / Pan Card"
              icon={<FontAwesome name="id-card" size={20} color="black" />}
              important={true}
              value={values.aadhaarCard}
              disabled={profileData?.profile?.kycStatus === "accepted"}
              onChangeText={(text) => {
                // 1. Remove spaces and special characters
                let formatted = text.replace(/[^a-zA-Z0-9]/g, "");

                // 2. Force uppercase
                formatted = formatted.toUpperCase();

                // 3. Update formik
                setFieldValue("aadhaarCard", formatted);
              }}
              // keyboardType="number-pad"
              maxLength={12}
              error={errors.aadhaarCard && touched?.aadhaarCard ? errors?.aadhaarCard :""}
            />
            <InputControl
              lableName="Address"
              placeholder="Tap the map icon to select address"
              icon={
                <TouchableOpacity>
                  <Entypo name="location-pin" size={24} color="black" />
                </TouchableOpacity>
              }
              important={true}
              contentStyle={{ textAlignVertical: "center" }}
              value={values.address}
              disabled={profileData?.profile?.kycStatus === "accepted"}
              onChangeText={(text) => setFieldValue("address", text)}
              error={errors.address &&touched?.address ? errors?.address :""}
              multiline
              numberofline={Platform.OS === "ios" && 4}
              RightIcon={
                profileData?.profile?.kycStatus === "accepted" ? null : (
                  <TouchableOpacity
                    onPress={() => router.push("/selectaddressinmap")}
                  >
                    <FontAwesome6
                      name="map-location-dot"
                      size={24}
                      color={coardsError ? "red" : "#0000ff"}
                    />
                  </TouchableOpacity>
                )
              }
            />
            <InputControl
              lableName="Email ID"
              placeholder="Enter Email ID"
              icon={<FontAwesome name="envelope" size={20} color="black" />}
              important={true}
              disabled={profileData?.profile?.kycStatus === "accepted"}
              value={values.emailID}
              onChangeText={(text) => {
                setApiErr("");
                const sanitizedEmail = text.replace(/\s/g, "").toLowerCase();
                setFieldValue("emailID", sanitizedEmail);
              }}
              error={errors.emailID && touched?.emailID ? errors?.emailID:""}
            />
            {apiErr && (
              <Text className="text-red-500 text-center mt-2">{apiErr}</Text>
            )}

            <View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
              {type !== "update" && (
                <TouchableOpacity
                  className="border border-[#5F47FF] rounded-lg p-3 flex-1 py-4"
                  onPress={() => resetForm()}
                >
                  <Text className="text-[#5F47FF] text-center ">Clear</Text>
                </TouchableOpacity>
              )}
              <Custombutton
                label={type === "update" ? "Update" : "Submit"}
                loading={AddProfile.isPending}
                onPress={handleSubmit}
                buttonstyles={"flex-1 py-4"}
                textstyle={"font-nunitoBold text-white"}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}
