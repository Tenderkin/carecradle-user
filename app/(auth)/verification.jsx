import { router, useLocalSearchParams } from "expo-router";
import { useFormik } from "formik";
import { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import VerifyBgIcon from "../../assets/svgs/verifybg";
import VerifyFrontIcon from "../../assets/svgs/verifyfront";
import Custombutton from "../../components/custombutton";
import Customheader from "../../components/customHeader";
import OTPinput from "../../components/customOTP";
import { VerifyOtp } from "../../constants/validations";
import { useAuth } from "../../context/authContext";
import useCustomToast from "../../helpers/customTost";
import Timer from "../../helpers/otptimmer";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { OTPVerificationApi, ResendOTPApi } from "../../services/calls";
export default function Verification() {
  const { width } = Dimensions.get("window");
  const { showToast } = useCustomToast();
  const { phoneNumber } = useLocalSearchParams();
  const [codes, setCodes] = useState(Array(4).fill(""));
  const { HandleLogin } = useAuth();
  const [errorMessages, setErrorMessages] = useState();
  const [seconds, setSeconds] = useState(60);
  const refs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [timer, setTimer] = useState(60);
  const [isDisabled, setIsDisabled] = useState(true);
  const [ApiErr, setApiErr] = useState("");
  const OTPMutation = useCustomMutation(OTPVerificationApi, "Login Success");
  useMutationEffect({
    isSuccess: OTPMutation.isSuccess,
    isError: OTPMutation.isError,
    onSuccess: async () => {
      const successData = OTPMutation;
      const statusCode = OTPMutation.status;
      console.log("otp success data", successData);
      if (successData?.status === "success" || statusCode === 200) {
        if (
          successData?.data?.data?.isProfileSubmitted &&
          successData?.data?.data?.kycStatus === "notRequested"
        ) {
          // await HandleLogin(phoneNumber);
          router.replace({
            pathname: "/kycverification",
            params: { phoneNumber: phoneNumber },
          });
        } else if (successData?.data?.data?.isProfileSubmitted) {
          await HandleLogin(phoneNumber);
          router.replace("/(home)");
        } else {
          router.replace({
            pathname: "/personalinfo",
            params: { phoneNum: phoneNumber },
          });
        }
      }
    },
    onError: () => {
      console.log("-0-0-0-00-0-", OTPMutation);
      const errorMsg =
        OTPMutation.error?.response?.data.message || "Internal server error";
      setApiErr(errorMsg);
    },
  });
  const ResendMutation = useCustomMutation(ResendOTPApi, "Login Success");
  useMutationEffect({
    isSuccess: ResendMutation.isSuccess,
    isError: ResendMutation.isError,
    onSuccess: async () => {
      const successData = ResendMutation;
      const statusCode = ResendMutation.status;
      console.log("otp success data", successData);
      if (successData?.status === "success" || statusCode === 200) {
        showToast(successData?.data?.data?.message, {
          type: "success",
          colors: "green",
          animationType: "zoom-in",
          icons: null,
        });
      }
    },
    onError: () => {
      console.log("-0-0-0-00-0-", ResendMutation);
      const errorMsg =
        ResendMutation.error?.response?.data.message || "Internal server error";
      setApiErr(errorMsg);
    },
  });
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval); // Cleanup on unmount
    } else {
      setIsDisabled(false); // Enable button after 60 seconds
    }
  }, [timer]);

  
  const { values, setFieldValue, handleSubmit, errors, touched } = useFormik({
    initialValues: {
      otp: "",
    },
    validationSchema: VerifyOtp,
    onSubmit: (values) => {
      console.log(values);
      const data = new FormData();
      data.append("otp", values.otp);
      OTPMutation.mutate(data);
    },
  });
  const onChangeCode = (text, index) => {
    // Sanitize input to allow only numbers
    setApiErr("");
    const numericText = text.replace(/[^0-9]/g, "");

    if (numericText.length > 1) {
      setErrorMessages(undefined);

      // Create a new codes array with all the numericText characters
      const newCodes = numericText.split(""); // Split text into individual digits
      setCodes(newCodes); // Set the new codes array
      // if (refs[3] && refs[3].current) {
      //   refs[3].current.focus();
      // }
      if (newCodes.length === 4) {
        setFieldValue("otp", newCodes.join(""));
        Keyboard.dismiss(); // ✅ Auto-close after 4 digits
      } else if (refs[newCodes.length]?.current) {
        refs[newCodes.length].current.focus();
      }
      return;
    }
    setErrorMessages(undefined);
    const newCodes = [...(codes || [])]; // Ensure codes is not undefined
    newCodes[index] = numericText; // Update the specific index with numericText
    setCodes(newCodes);

    // After updating, focus the next input if necessary
    if (
      numericText !== "" &&
      index < 3 &&
      refs[index + 1] &&
      refs[index + 1].current
    ) {
      refs[index + 1].current.focus();
    }
    setFieldValue("otp", newCodes.join(""));
    if (newCodes.every((digit) => digit !== "")) {
      Keyboard.dismiss();
    }
  };
  return (
    <View className="flex-1 justify-center bg-background">
      <Customheader />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "padding"}
        keyboardVerticalOffset={40}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            // style={{ width: width * 0.76, height: width * 0.56 }}
            className="self-center"
          >
            <View>
              <View className="relative">
                <VerifyBgIcon />
              </View>
              <View className="absolute  self-center">
                <VerifyFrontIcon />
              </View>
            </View>
          </View>
          <View className="self-center mt-9">
            <Text
              className="font-nunitoMedium text-[28px] text-black"
              style={{
                fontFamily: "nunitoBold",
              }}
            >
              OTP Verification
            </Text>
            <Text
              className="text-secondary text-[18px] font-nunitoMedium mt-4"
              style={{
                fontFamily: "nunitoSemiBold",
              }}
            >
              Enter the OTP
            </Text>
            <Text
              className="text-[#888888] text-[14px] font-nunitoMedium"
              style={{
                fontFamily: "nunitoMedium",
              }}
            >
              A 4 digit code is sent to your mobile number
            </Text>
          </View>
          <View className="flex flex-col  items-start ">
            <OTPinput
              codes={codes}
              refs={refs}
              errorMessages={errorMessages}
              onChangeCode={onChangeCode}
            />
            {errors.otp && touched.otp && (
              <Text
                className={` mt-4 text-red-500 text-sm mx-20 font-nunitoMedium`}
              >
                {errors.otp}
              </Text>
            )}
            {ApiErr && (
              <Text className="text-red-500 mx-24 font-nunitoMedium">
                {ApiErr}
              </Text>
            )}
          </View>
          <View className="mx-10 mt-20">
            <Custombutton
              label={"Submit"}
              onPress={handleSubmit}
              buttonstyles={"py-3"}
              loading={OTPMutation?.isPending}
            />
          </View>

          <Timer
            seconds={seconds}
            setSeconds={setSeconds}
            duration={60}
            handleResendOTP={() => {
              ResendMutation.mutate();
            }}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
