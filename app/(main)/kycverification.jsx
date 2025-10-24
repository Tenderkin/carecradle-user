import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Next3DaysCalender from "../../components/calenders/kycCalender";
import CustomHeader from "../../components/customHeader";
import Custombutton from "../../components/custombutton";
import { useAuth } from "../../context/authContext";
import { useErrModal } from "../../context/errormodalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { KYCSlot } from "../../services/calls";
export default function Kycverification() {
  const { phoneNumber, startDate } = useLocalSearchParams();
  console.log("phoneNumber", phoneNumber);
  const { HandleLogin } = useAuth();
  const { showError } = useErrModal();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [err, setErr] = useState("");
  const { width } = Dimensions.get("window");

  const KYCSlotMutation = useCustomMutation(KYCSlot);

  useMutationEffect({
    isSuccess: KYCSlotMutation.isSuccess,
    isError: KYCSlotMutation.isError,
    onSuccess: async () => {
      const successData = KYCSlotMutation;
      const statusCode = KYCSlotMutation.status;
      console.log("Profile Added", successData);
      if (successData?.status === "success") {
        {
          phoneNumber && (await HandleLogin(phoneNumber));
        }
        router.replace({
          pathname: "/(home)",
          params: { message: "KYC" },
        });
      }
    },
    onError: () => {
      console.log("-0-0-0-00-0-", KYCSlotMutation);
      const errorMsg =
        KYCSlotMutation.error?.response?.data.message ||
        "Internal server error";
      // setApiErr(errorMsg);
      showError(errorMsg);
    },
  });

  const SkipKYC = async () => {
    {
      phoneNumber && (await HandleLogin(phoneNumber));
    }
    router.replace("/(home)");
  };
  console.log("startDate", startDate);
  return (
    <View className="flex-1 bg-background">
      <CustomHeader
        title="KYC Verification Date"
        handlingroute={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/(auth)");
          }
        }}
      />

      <Next3DaysCalender
        setSelectedKYCDate={(date) => {
          setSelectedDate(date);
          setErr("");
        }}
        startDate={startDate}
      />

      <View
        className="bg-white p-4 rounded-lg "
        style={{
          marginHorizontal: 20,
          padding: 10,
          paddingVertical: 20,
        }}
      >
        <Text className="font-nunitoMedium text-[15px]">
          Selected Time Slot
        </Text>
        <View
          style={{
            marginTop: 10,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <TouchableOpacity
            style={{
              width: width / 2.5,
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              backgroundColor:
                selectedTimeSlot === "9:00AM - 11:00AM"
                  ? "#DDE0FF"
                  : "transparent",
              borderWidth: 1,
              borderColor:
                selectedTimeSlot === "9:00AM - 11:00AM" ? "#4225AE" : "black",
              borderRadius: 30,
              paddingHorizontal: 12,
              paddingVertical: 10,
            }}
            onPress={() => setSelectedTimeSlot("9:00AM - 11:00AM")}
          >
            <MaterialCommunityIcons
              name="clock"
              size={24}
              color={`${selectedTimeSlot === "9:00AM - 11:00AM" ? "#5F47FF" : "black"}`}
            />

            <Text
              style={{
                fontSize: Platform.OS ? 10 : 12,
                color: `${selectedTimeSlot === "9:00AM - 11:00AM" ? "#5F47FF" : "black"}`,
              }}
            >
              9:00AM - 11:00AM
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              width: width / 2.5,
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              backgroundColor:
                selectedTimeSlot === "11:00AM - 1:00PM"
                  ? "#DDE0FF"
                  : "transparent",
              borderWidth: 1,
              borderColor:
                selectedTimeSlot === "11:00AM - 1:00PM" ? "#4225AE" : "black",
              borderRadius: 30,
              paddingHorizontal: 12,
              paddingVertical: 10,
            }}
            onPress={() => setSelectedTimeSlot("11:00AM - 1:00PM")}
          >
            <MaterialCommunityIcons
              name="clock"
              size={24}
              color={`${selectedTimeSlot === "11:00AM - 1:00PM" ? "#5F47FF" : "black"}`}
            />

            <Text
              style={{
                fontSize: Platform.OS ? 10 : 12,
                color: `${selectedTimeSlot === "11:00AM - 1:00PM" ? "#5F47FF" : "black"}`,
              }}
            >
              11:00AM - 1:00PM
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className="mx-10">
        {err ? (
          <Text className="text-red-500 text-center my-3">{err}</Text>
        ) : null}
        <Custombutton
          label={
            KYCSlotMutation.isPending ? (
              <ActivityIndicator color={"#fff"} />
            ) : (
              "Submit"
            )
          }
          buttonstyles={"mt-10"}
          onPress={() => {
            if (!selectedDate) {
              showError("Please select the date");
              return;
            }
            if (!selectedTimeSlot) {
              showError("Please select the timeslot");
              return;
            }
            const data = {
              kycVerificationDate: selectedDate,
              kycTimeSlot: selectedTimeSlot,
            };
            KYCSlotMutation.mutate(data);
          }}
        />
        <TouchableOpacity className="self-center my-5" onPress={SkipKYC}>
          <Text className="text-primary font-nunitoSemiBold text-[15px]">
            Skip KYC Verification
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
