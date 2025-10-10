import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  Text,
  View,
} from "react-native";
import NurseVisitCalender from "../../components/calenders/nursevisit";
import CustomHeader from "../../components/customHeader";
import Custombutton from "../../components/custombutton";
import { AllTimeSlots } from "../../components/subscription/AllTimeSlots";
import { useErrModal } from "../../context/errormodalcontext";
import { useModal } from "../../context/modalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { AllSlotsApi, UpdateNurseVisitApi } from "../../services/calls";
import ContentData from "../../utlis/content";
export default function NurseVisit() {
  const { id, packageId, startDate, endDate } = useLocalSearchParams();
  console.log("subscription id", id, packageId);
  const { showError } = useErrModal();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("9:00AM - 11:00AM");
  const [err, setErr] = useState("");
  const { width } = Dimensions.get("window");
  const { ShowGlobalModal } = useModal();

  const { data } = useQuery({
    queryKey: ["allslots", packageId],
    queryFn: () => AllSlotsApi(packageId),
    enabled: !!packageId,
  });
  const UpdateNursevisit = useCustomMutation(
    UpdateNurseVisitApi,
    "subscriptionstatus"
  );

  useMutationEffect({
    isSuccess: UpdateNursevisit.isSuccess,
    isError: UpdateNursevisit.isError,
    onSuccess: async () => {
      const successData = UpdateNursevisit;
      const statusCode = UpdateNursevisit.status;
      console.log("Profile Added", successData);
      if (successData?.status === "success" || statusCode === 200) {
        ShowGlobalModal(
          true, // show modal
          "“Request sent to Admin”", // title
          "", // description
          () => router.replace("/(home)"), // event when pressing Yes,
          "Ok",
          false
        );
      }
    },
    onError: () => {
      console.log("-0-0-0-00-0-", UpdateNursevisit);
      const errorMsg =
        UpdateNursevisit.error?.response?.data.message ||
        "Internal server error";
      // setApiErr(errorMsg);
      showError(errorMsg);
    },
  });
  return (
    <View className="flex-1 bg-background">
      <CustomHeader title="Nurse Start Date" />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="px-5 m-3 mt-7">
          <Text className="font-nunitoMedium text-[15px]">
            Date & Time Slots
          </Text>
          <Text className="font-nunitoRegular text-start">
            {ContentData.nursevisit}
          </Text>
        </View>

        <NurseVisitCalender
          setSelectedKYCDate={(date) => {
            setSelectedDate(date);
            setErr("");
          }}
          startDate={startDate}
          endDate={endDate}
        />

        <AllTimeSlots
          slots={data?.data?.timeSlots}
          setSelectedTimeSlot={setSelectedTimeSlot}
          selectedTimeSlot={selectedTimeSlot}
        />
        <View className="mx-10">
          {err ? (
            <Text className="text-red-500 text-center my-3 font-nunitoMedium">
              {err}
            </Text>
          ) : null}
          <Custombutton
            label={
              UpdateNursevisit.isPending ? (
                <ActivityIndicator color={"#fff"} />
              ) : (
                "Submit"
              )
            }
            buttonstyles={"mt-10"}
            onPress={() => {
              if (!selectedDate) {
                setErr("Please select the date");
                return;
              }
              const data = {
                subscriptionId: id,
                startDate: selectedDate,
                selectedTimeSlot: selectedTimeSlot,
              };
              UpdateNursevisit.mutate(data);
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}
