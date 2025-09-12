import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Dependentcard from "../../components/cards/dependentcard";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import { AllTimeSlots } from "../../components/subscription/AllTimeSlots";
import { useErrModal } from "../../context/errormodalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import {
    AllSlotsApi,
    SubscriptionStatusApi,
    UpdateSlotApi,
} from "../../services/calls";

export default function Updateslot() {
  const { showError } = useErrModal();
  const { id, subid, packageid } = useLocalSearchParams();
  const [subdetails, setSubdetails] = useState({});
  const [apierr, setApiErr] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const { data } = useQuery({
    queryKey: ["allslots", packageid],
    queryFn: () => AllSlotsApi(packageid),
    enabled: !!packageid,
  });

  const { data: subscriptionstatus } = useQuery({
    queryKey: ["subscriptionstatus"],
    queryFn: SubscriptionStatusApi,
  });

  useEffect(() => {
    if (subscriptionstatus?.data?.subscriptions && id) {
      const res = subscriptionstatus?.data?.subscriptions.find(
        (item) => item.babyId === id
      );
      setSubdetails(res);
    }
  }, [id, subscriptionstatus]);
  const SlotUpdate = useCustomMutation(UpdateSlotApi, "Login Success");
  useMutationEffect({
    isSuccess: SlotUpdate.isSuccess,
    isError: SlotUpdate.isError,
    onSuccess: async () => {
      const successData = SlotUpdate;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = SlotUpdate.status;
      if (successData?.status === "success" || statusCode === 200) {
        router.navigate({
          pathname: "/paymentsuccess",
          params: { comingFrom: "slotupdate" },
        });
      }
    },
    onError: () => {
      const errorMsg =
        SlotUpdate.error?.response?.data.message || "Internal server error";
      setApiErr(errorMsg);
      showError(errorMsg);
    },
  });
  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 100 }}
      className="flex-1 bg-background"
    >
      <CustomHeader title="Update Slot" />
      <View className="p-3 m-3">
        <Text>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam earum
          iste molestiae voluptates blanditiis. Quam, debitis animi harum
          reiciendis dolores unde incidunt! Corporis, quam voluptatem vero iure
          exercitationem ex! Eligendi!
        </Text>{" "}
      </View>
      <Dependentcard
        title="Active Subscription"
        updateslot={true}
        data={subdetails}
        slot={subdetails?.timeSlot}
        days={subdetails?.daysLeft + " days left"}
        packagename={subdetails?.carePackage}
      />
      <Text className="m-2 px-6 text-sm font-nunitoMedium">
        *Heads up! You’re allowed to update your slots up to 2 times only.
      </Text>
      <AllTimeSlots
        title="Update Time Slots"
        desc="kjhjjgj"
        slots={data?.data?.timeSlots}
        setSelectedTimeSlot={(slot) => {
          setSelectedTimeSlot(slot);
          setApiErr("");
        }}
        selectedTimeSlot={selectedTimeSlot}
        disableSlots={subdetails?.timeSlot}
      />
      {
        apierr !== "" && (
          <Text className="text-red-500 text-center mt-3">{apierr}</Text>
        ) /* Display error message if apierr is not empty */
      }
      <View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
        <TouchableOpacity className="border border-[#5F47FF] rounded-lg p-3 flex-1">
          <Text className="text-[#5F47FF] text-center">Cancel</Text>
        </TouchableOpacity>
        <Custombutton
          label={"Update"}
          onPress={() => {
            if (!selectedTimeSlot) {
              setApiErr("Please select a time slot");
              return;
            }
            const data = {
              newTimeSlot: selectedTimeSlot,
              subscriptionId: subid,
            };
            SlotUpdate.mutate(data);
          }}
          buttonstyles={"flex-1"}
          textstyle={"font-bold text-white"}
        />
      </View>
    </ScrollView>
  );
}
