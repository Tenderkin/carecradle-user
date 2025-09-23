import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import FreeTrailCalender from "../../components/calenders/freetrailcalender";
import CustomButton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import { AllTimeSlots } from "../../components/subscription/AllTimeSlots";
import { useErrModal } from "../../context/errormodalcontext";
import { useModal } from "../../context/modalcontext";
import { useSubContext } from "../../context/subscriptioncontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { AllSlotsApi, CrateOrderApi } from "../../services/calls";
export default function FreeTrailSub() {
  const { storePackageData, subscriptionPackage } = useSubContext();
  const { showError } = useErrModal();
  const [freeTrailDate, setFreeTrailDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [apierr, setApiErr] = useState("");
  const [showDate, setShowDate] = useState(null);
  const { ShowGlobalModal } = useModal();
  const { data } = useQuery({
    queryKey: ["allslots", subscriptionPackage?.id],
    queryFn: () => AllSlotsApi(subscriptionPackage?.id),
    enabled: !!subscriptionPackage?.id,
  });

  const CreatOrderMutation = useCustomMutation(CrateOrderApi, "Login Success");
  useMutationEffect({
    isSuccess: CreatOrderMutation.isSuccess,
    isError: CreatOrderMutation.isError,
    onSuccess: async () => {
      const successData = CreatOrderMutation;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = CreatOrderMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        ShowGlobalModal(
          true, // show modal
          "You have started your free trial",
          "Enjoy full access to premium features during your trial period.",
          () => router.replace("/(home)"),
          "Continue",
          false
        );
      }
    },
    onError: () => {
      const errorMsg =
        CreatOrderMutation.error?.response?.data?.message ||
        "Internal server error";
      // console.log(errorMsg);
      // setApiErr(errorMsg);
      if (
        errorMsg ===
        "Your free trial has ended. Each user is entitled to only one free trial. Please subscribe to continue enjoying premium features"
      ) {
        ShowGlobalModal(
          true, // show modal
          errorMsg,
          "",
          () => router.replace("/(subscription)"),
          "Subscribe Now",
          false
        );
      } else {
        showError(errorMsg);
      }
    },
  });

  const HandleSubscription = () => {
    if (!freeTrailDate) {
      showError("Please select date");
      return;
    }
    if (!selectedTimeSlot) {
      showError("Please select the time slot");
      return;
    }
    const data = {
      carePackageId: subscriptionPackage?.id,
      selectedTimeSlot: selectedTimeSlot,
      startDate: freeTrailDate,
      babyId: subscriptionPackage?.babyId,
      isTrial: true,
    };
    CreatOrderMutation.mutate(data);
    console.log("980998096879068095860", data);
  };
  return (
    <>
      <CustomHeader title={"Select Date and Slot"} />
      <ScrollView
        className="flex-1 bg-background px-3"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Text className="p-3 pt-7 font-nunitoMedium text-[2opx]">
          Select Date & Time Slots
        </Text>
        <View className="bg-white p-3 flex flex-row items-center gap-x-2 px-3 rounded-lg mx-5">
          <Ionicons name="calendar-clear" size={22} color="black" />
          <Text className="font-nunitoMedium text-[15px]">
            {freeTrailDate ? showDate : "dd/mm/yyyy"}
          </Text>
        </View>
        <FreeTrailCalender
          setFreeTrailDate={setFreeTrailDate}
          setShowDate={setShowDate}
        />
        <AllTimeSlots
          slots={data?.data?.timeSlots}
          setSelectedTimeSlot={setSelectedTimeSlot}
          selectedTimeSlot={selectedTimeSlot}
        />
        {apierr && (
          <Text className="text-red-500 text-center mt-3 ">{apierr}</Text>
        )}
        <CustomButton
          label="Continue"
          onPress={HandleSubscription}
          loading={CreatOrderMutation.isPending}
          buttonstyles={"mt-10 mb-20 mx-5"}
          textstyle={"font-nunitoMedium text-white"}
        />
      </ScrollView>
    </>
  );
}
