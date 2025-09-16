import AsyncStorage from "@react-native-async-storage/async-storage";
import Checkbox from "expo-checkbox";
import { router, useFocusEffect } from "expo-router";
import { useFormik } from "formik";
import { useCallback, useState } from "react";
import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MomBabyIcon from "../../assets/svgs/mom baby";
import Custombutton from "../../components/custombutton";
import { LoginInYup } from "../../constants/validations";
import useCustomToast from "../../helpers/customTost";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { loginRequest } from "../../services/calls";
import { registerForPushNotificationsAsync } from "../../utlis/registrationsPushNotifications";

import { RFValue } from "react-native-responsive-fontsize";
export default function Index() {
  const { width } = Dimensions.get("window");
  const { showToast } = useCustomToast();
  const [isChecked, setChecked] = useState(false);
  const [err, setErr] = useState(false);
  const [ApiErr, setApiErr] = useState("");
  const [fcm, SetFcm] = useState("");

  async function FetchFcm() {
    console.log("-0-0-0-0-0-00-0-9999");
    const res = await registerForPushNotificationsAsync();
    console.log("fcm token", res);
    SetFcm(res);
  }

  useFocusEffect(
    useCallback(() => {
      FetchFcm();
    }, [])
  );
  const Loginmutation = useCustomMutation(loginRequest, "Login Success");
  useMutationEffect({
    isSuccess: Loginmutation.isSuccess,
    isError: Loginmutation.isError,
    onSuccess: async () => {
      const successData = Loginmutation;
      console.log("success ", successData?.data?.data);
      const statusCode = Loginmutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        showToast(successData?.data?.data?.message, {
          type: "success",
          colors: "green",
          animationType: "zoom-in",
          icons: null,
        });
        await AsyncStorage.setItem(
          "nonverifiedtoken",
          successData?.data?.data?.token
        );
        router.push({
          pathname: "/verification",
          params: { phoneNumber: values.phoneNumber },
        });
      }
    },
    onError: () => {
      console.log("error status", Loginmutation);
      const errorMsg = Loginmutation.error?.message || "Internal server error";
      setApiErr(
        errorMsg === "Request failed with status code 502"
          ? "Bad Gateway"
          : errorMsg
      );
    },
  });
  const { values, setFieldValue, errors, touched, handleBlur, handleSubmit } =
    useFormik({
      initialValues: {
        phoneNumber: "",
      },
      validationSchema: LoginInYup,
      onSubmit: () => {
        const formdata = new FormData();
        formdata.append("phoneNumber", values.phoneNumber);
        formdata.append("fcmToken", fcm);
        formdata.append(
          "fcmTokenType",
          Platform.OS === "ios" ? "ios" : "android"
        );
        if (!isChecked) {
          console.log("-0-0-0");
          setErr(true);
          return;
        } else {
          Loginmutation.mutate(formdata);
        }
      },
    });
  return (
    <View className="flex-1 justify-center bg-background">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "padding"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
      >
        <ScrollView
          contentContainerStyle={{ flex: 1, justifyContent: "center" }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            // style={{ width: width * 0.76, height: width * 0.56 }}
            className="self-center"
          >
            {/* <Image
              source={images.mombaby}
              resizeMode="cover"
              className="w-full h-full"
            /> */}
            <MomBabyIcon />
          </View>
          {/* <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      > */}
          <View className="mt-10 px-5">
            <Text className="font-nunitoMedium text-black text-[28px]">
              Login
            </Text>
            <Text className="font-nunitoRegular text-[#252525] text-[17px] mt-3">
              Mobile number
            </Text>
            <View className="mt-2  flex-row items-center p-3 bg-[#FFFFFF]">
              <View>
                <Text
                  className="font-nunitoRegular text-[16px] text-[#252525]"
                  style={{ fontSize: RFValue(11) }}
                >
                  +91
                </Text>
              </View>
              <View className="w-[1px] ml-2 h-full bg-[#888888]" />
              <View className="pl-3 flex-1">
                <TextInput
                  className="font-nunitoRegular text-black"
                  placeholder="Enter your number"
                  placeholderTextColor="#888888"
                  name="phoneNumber"
                  keyboardType="number-pad"
                  value={values.phoneNumber}
                  onChangeText={(text) => {
                    const digitsOnly = text.replace(/[^0-9]/g, ""); // remove anything not 0-9
                    setFieldValue("phoneNumber", digitsOnly);
                  }}
                  onBlur={handleBlur("phoneNumber")}
                  maxLength={10}
                />
              </View>
            </View>
            {errors.phoneNumber && touched.phoneNumber && (
              <Text className="font-nunitoRegular text-red-500 ">
                {errors.phoneNumber}
              </Text>
            )}
            <View className="flex flex-row mt-2 items-center gap-x-3">
              <Checkbox
                value={isChecked}
                onValueChange={() => {
                  setChecked(!isChecked);
                  setErr(false);
                }}
                style={{
                  borderColor: err ? "red" : "",
                }}
              />
              <View className="flex flex-row items-center">
                <Text
                  className={`font-nunitoMedium ${err ? "text-red-500" : "text-[#252525]"} text-[13px]`}
                >
                  Accept{" "}
                </Text>
                <TouchableOpacity onPress={() => router.navigate("/tandc")}>
                  <Text
                    className={`font-nunitoMedium underline ${err ? "text-red-500" : "text-primary "} text-[13px]`}
                  >
                    Terms & Condition
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {ApiErr && (
              <Text className="text-red-500 text-center font-nunitoMedium">
                {ApiErr}
              </Text>
            )}
            <Custombutton
              label="Send OTP"
              loading={Loginmutation?.isPending}
              buttonstyles="my-8"
              onPress={async () => {
                handleSubmit();
              }}
            />
            {/* <TouchableOpacity className="flex flex-row items-center justify-center gap-x-3 border-[0.7px] p-3 rounded-md bg-white border-black">
            <View className="w-7 h-7">
              <Image
                source={images.google}
                className="h-full w-full"
                resizeMode="cover"
              />
            </View>
            <Text className="font-nunitoMedium text-[#252525]">
              Continue With Google
            </Text>
          </TouchableOpacity> */}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {/* </KeyboardAvoidingView> */}
    </View>
  );
}
