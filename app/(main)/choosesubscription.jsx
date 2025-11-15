import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import CustomCalender from "../../components/calenders/customCalender";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import SpinnerModal from "../../components/Modals/spinner";
import { AllTimeSlots } from "../../components/subscription/AllTimeSlots";
import { PaymentSummaryModal } from "../../components/subscription/finalamountcard";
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
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [orderId, setOrderId] = useState("");
  const [apierr, setApiErr] = useState("");

  const [SelectPackageFromDate, setSelectPackageFromdate] = useState(null);
  const [SelectPackageEndDate, setSelectPackageEnddate] = useState(null);
  const [packageDuration, setPcakgeDuration] = useState(null);

  const [showLoadingModal, setShowLoadingModal] = useState(false);
  const [details, setDetails] = useState(null);
  const [VerifyOrderId, setVerifyOrderid] = useState("");
  const [VerifyKeyId, setVerifykeyid] = useState("");

  console.log("subscriptionPackage--selected",subscriptionPackage)

  const { data } = useQuery({
    queryKey: ["allslots", subscriptionPackage?.id],
    queryFn: () => AllSlotsApi(subscriptionPackage?.id),
    enabled: !!subscriptionPackage?.id,
  });
  const CreatOrderMutation = useCustomMutation(CrateOrderApi);
  useMutationEffect({
    isSuccess: CreatOrderMutation.isSuccess,
    isError: CreatOrderMutation.isError,
    onSuccess: async () => {
      const successData = CreatOrderMutation;
      console.log(
        "success order created ",
        successData?.data?.data?.orderId,
        successData?.data?.data?.key_id
      );
      const statusCode = CreatOrderMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("sdfdfddf", successData);
        setVerifyOrderid(successData?.data?.data?.orderId);
        setVerifykeyid(successData?.data?.data?.key_id);
        setDetails(successData?.data?.data?.details);
        // handlePayment(
        //   successData?.data?.data?.orderId,
        //   successData?.data?.data?.key_id
        // );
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
        setVerifyOrderid("");
        setVerifykeyid("");
        setDetails(null);
        await RemovePackageData();
        router.replace({
          pathname: "/paymentsuccess",
          params: { reqId: orderId, comingFrom: "Payment" },
        });
      }
    },
    onError: () => {
      const errorMsg =
        VerifyOrderMutation.error?.response?.data?.message ||
        "Internal server error";
      setVerifyOrderid("");
      setVerifykeyid("");
      router.replace("/paymentfailed");
      console.log(errorMsg);
      //   setApiErr(errorMsg);
    },
  });
  const HandleSubscription = () => {
    const data = {
      carePackageId: subscriptionPackage?.id,
      selectedTimeSlot: selectedTimeSlot,
      startDate: SelectPackageFromDate,
      endDate: SelectPackageEndDate,
      babyId: subscriptionPackage?.babyId,
      isTrial: false,
      duration: packageDuration,
    };
    console.log("980998096879068095860", data);
    setVerifyOrderid("");
    setVerifykeyid("");
    CreatOrderMutation.mutate(data);
  };

  const handlePayment = (orderId, key) => {
    setOrderId(orderId);
    const options = {
      description: "Credits towards consultation",
      image: "https://i.imgur.com/3g7nmJC.jpg",
      currency: "INR",
      key: key, // 🔑 Replace with your Razorpay Key ID
      name: "Cradlewell",
      order_id: orderId, // 🧾 Must be generated from your backend using Razorpay Orders API
      prefill: {
        email: profileData?.profile?.email || "gaurav.kumar@example.com",
        contact: profileData?.phoneNumber,
        name: profileData?.profile?.fullName,
      },
      theme: {
        color: "#5F47FF",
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

  console.log(
    "subscriptionPackage",
    SelectPackageFromDate,
    SelectPackageEndDate,
    packageDuration
  );

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-background "
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <CustomHeader title={"Select Date and Slot"} />
      <View className="flex flex-row items-center justify-center gap-x-3 mt-9 ">
        {/* <SelectSubPackageCard
          setSelectedPackage={setSelectedPackage}
          selectedPackage={selectedPackage}
          name={subscriptionPackage?.name}
          amount={subscriptionPackage?.amount / 2}
          days={15}
        />
        <SelectSubPackageCard
          setSelectedPackage={setSelectedPackage}
          selectedPackage={selectedPackage}
          name={subscriptionPackage?.name}
          amount={subscriptionPackage?.amount}
          days={30}
        /> */}
      </View>
      <CustomCalender
        // count={selectedPackage}
        // noselect={!selectedPackage}
        // setPcakgeDuration={setPcakgeDuration}
        // setPacakgeStartdate={(date) => {}}
        setPacakgeStartdate={(start) => {
          setSelectPackageFromdate(start);
          setDetails(null);
          setSelectedTimeSlot(null);
        }}
        minDays={subscriptionPackage?.minDays}
        setPcakgeDuration={(duration) => {
          setPcakgeDuration(duration);

          // if duration available, calculate end date and store
          if (SelectPackageFromDate && duration) {
            const start = new Date(SelectPackageFromDate);
            const end = new Date(start);
            end.setDate(start.getDate() + duration);
            const endStr = end.toISOString().split("T")[0];
            setSelectPackageEnddate(endStr);
          } else {
            setSelectPackageEnddate(null);
          }
        }}
      />
      <View className="mt-6 mx-5">
        <AllTimeSlots
          slots={data?.data?.timeSlots}
          setSelectedTimeSlot={setSelectedTimeSlot}
          selectedTimeSlot={selectedTimeSlot}
          //   setSelectedTimeSlot={setSelectedTimeSlot}
          //   selectedTimeSlot={selectedTimeSlot}
        />
      </View>
      {details && (
        <View className="mt-6 mx-5">
          <PaymentSummaryModal
            pricePerDay={details?.perDayPrice}
            numberOfDays={details?.duration}
            gstPercentage={details?.gstPercent}
            gstAmount={details?.gstAmount}
            baseAmount={details?.baseAmount}
            totalAmount={details?.totalAmount}
          />
        </View>
      )}
      <View className="mt-7 mx-5 mb-6">
        <Custombutton
          label={"Continue"}
          loading={CreatOrderMutation?.isPending}
          textstyle={"text-[15px]"}
          buttonstyles={"mx-5"}
          onPress={() => {
            if (!SelectPackageFromDate) {
              showError("Please select startdate");
              return;
            } else if(!packageDuration)
              {
                   showError("Please select enddate");
              return;
              } else if (!selectedTimeSlot) {
              showError("Please select timeslot");
              return;
            }
            if (VerifyOrderApi && VerifyKeyId && details) {
              handlePayment(VerifyOrderId, VerifyKeyId);
            } else {
              HandleSubscription();
            }
          }}
        />
      </View>
      <SpinnerModal loadingModalVisible={VerifyOrderMutation?.isPending} />
    </ScrollView>
  );
}
