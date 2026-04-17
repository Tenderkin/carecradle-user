import { useQuery } from "@tanstack/react-query";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Dimensions, ScrollView, Text, TouchableOpacity, View } from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import CustomCalender from "../../components/calenders/customCalender";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import { AllTimeSlots } from "../../components/subscription/AllTimeSlots";
import { useAuth } from "../../context/authContext";
import { useErrModal } from "../../context/errormodalcontext";
import { useSubContext } from "../../context/subscriptioncontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import {
  AllSlotsApi,
  CrateOrderApi,
  VerifyOrderApi,
} from "../../services/calls";

export default function ChooseSubscription() {
  const { showError } = useErrModal();
  const { profileData } = useAuth();
  const { subscriptionPackage, RemovePackageData } = useSubContext();
  const [packageStartdate, setPacakgeStartdate] = useState("");
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [apierr, setApiErr] = useState("");
  const { width } = Dimensions.get("window");
  const { data } = useQuery({
    queryKey: ["allslots", subscriptionPackage?.id],
    queryFn: () => AllSlotsApi(subscriptionPackage?.id),
    enabled: !!subscriptionPackage?.id,
  });
  const durations = data?.data?.durations || [];
  const CreatOrderMutation = useCustomMutation(CrateOrderApi);
  useMutationEffect({
    isSuccess: CreatOrderMutation.isSuccess,
    isError: CreatOrderMutation.isError,
    onSuccess: async () => {
      const successData = CreatOrderMutation;
      console.log(
        "success ",
        successData?.data?.data?.orderId,
        successData?.data?.data?.key_id
      );
      const statusCode = CreatOrderMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("sdfdfddf");
        handlePayment(
          successData?.data?.data?.orderId,
          successData?.data?.data?.key_id
        );
      }
    },
    onError: () => {
      const errorMsg =
        CreatOrderMutation.error?.response?.data?.message ||
        "Internal server error";
      showError(errorMsg);
    },
  });
  const VerifyOrderMutation = useCustomMutation(
    VerifyOrderApi,
    "subscriptionstatus"
  );
  useMutationEffect({
    isSuccess: VerifyOrderMutation.isSuccess,
    isError: VerifyOrderMutation.isError,
    onSuccess: async () => {
      const successData = VerifyOrderMutation;
      const statusCode = VerifyOrderMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        await RemovePackageData();
        router.replace("/paymentsuccess");
      }
    },
    onError: () => {
      const errorMsg =
        VerifyOrderMutation.error?.response?.data?.message ||
        "Internal server error";
      router.replace("/paymentfailed");
      console.log(errorMsg);
      //   setApiErr(errorMsg);
    },
  });
  const HandleSubscription = () => {
    if (!selectedDuration) {
      setApiErr("Please select a duration");
      return;
    }
    if (!packageStartdate) {
      setApiErr("Please select date");
      return;
    }
    if (!selectedTimeSlot) {
      setApiErr("Please select the time slot");
      return;
    }
    const data = {
      carePackageId: subscriptionPackage?.id,
      selectedTimeSlot: selectedTimeSlot,
      startDate: packageStartdate,
      babyId: subscriptionPackage?.babyId,
      isTrial: false,
      duration: selectedDuration.durationHours,
    };
    console.log("booking data", data);
    CreatOrderMutation.mutate(data);
  };

  const handlePayment = (orderId, key) => {
    const options = {
      description: "Credits towards consultation",
      image: "https://i.imgur.com/3g7nmJC.jpg",
      currency: "INR",
      key: key, // 🔑 Replace with your Razorpay Key ID
      amount: "5000", // 💰 Amount in paise (5000 paise = ₹50)
      name: "Cradlewell",
      order_id: orderId, // 🧾 Must be generated from your backend using Razorpay Orders API
      prefill: {
        email: profileData?.profile?.email || "gaurav.kumar@example.com",
        contact: profileData?.phoneNumber,
        name: profileData?.profile?.fullName,
      },
      theme: {
        color: "#53a20e",
      },
    };

    RazorpayCheckout.open(options)
      .then((data) => {
        // ✅ Payment successful
        console.log("payment data 🤣🤫😍👌🏠🏠🏠🏠🏠🏠🏠", data);
        const formdata = new FormData();
        const Verifydata = {
          carePackageId: subscriptionPackage?.id,
          razorpay_order_id: orderId,
          razorpay_payment_id: data?.razorpay_payment_id,
          razorpay_signature: data?.razorpay_signature,
        };
        formdata.append("carePackageId", subscriptionPackage?.id);
        formdata.append("razorpay_order_id", orderId);
        formdata.append("razorpay_payment_id", data?.razorpay_payment_id);
        formdata.append("razorpay_signature", data?.razorpay_signature);
        console.log(
          "VerifydataVerifydataVerifydataVerifydataVerifydata",
          Verifydata
        );
        VerifyOrderMutation.mutate(Verifydata);
      })
      .catch((error) => {
        // ❌ Payment failed or cancelled
        // alert(`Error: ${error.code} | ${error.description}`);
      });
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-background "
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <CustomHeader />
      <View className="flex flex-row flex-wrap items-center justify-center gap-x-3 gap-y-3 mt-9 px-4">
        {durations.map((d, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              setSelectedDuration(d);
              setSelectedTimeSlot(null);
            }}
            style={{ width: width / 2.5, height: width * 0.35 }}
            className={`rounded-lg bg-white items-center justify-center ${selectedDuration?.durationHours === d.durationHours ? "border border-primary" : "border border-gray-200"}`}
          >
            <Text className="text-lg font-nunitoSemiBold text-primary">
              {d.durationHours} hrs / day
            </Text>
            <Text className="font-nunitoMedium text-gray-600 mt-1">
              ₹{d.perDayPrice} / day
            </Text>
            {d.shift ? (
              <Text className="text-xs text-gray-400 mt-1 capitalize">{d.shift}</Text>
            ) : null}
          </TouchableOpacity>
        ))}
      </View>
      <CustomCalender
        count={selectedDuration ? 30 : 0}
        noselect={!selectedDuration}
        setPacakgeStartdate={(date) => {
          if (!selectedDuration) {
            showError("Please select a duration first");
            return;
          } else {
            setPacakgeStartdate(date);
          }
        }}
      />
      <View className="mt-6">
        <AllTimeSlots
          slots={selectedDuration?.timeSlots || data?.data?.timeSlots}
          setSelectedTimeSlot={setSelectedTimeSlot}
          selectedTimeSlot={selectedTimeSlot}
        />
      </View>
      <View className="mt-7 mx-5 mb-6">
        <Custombutton
          label={"Continue"}
          loading={CreatOrderMutation?.isPending}
          onPress={() => {
            HandleSubscription();
            console.log(
              "pacakge to order",
              subscriptionPackage,
              packageStartdate,
              selectedTimeSlot
            );
          }}
        />
      </View>
    </ScrollView>
  );
}
