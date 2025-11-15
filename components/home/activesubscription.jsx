import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import BabyIcon from "../../assets/svgs/baby";
import images from "../../constants/images";
import { useErrModal } from "../../context/errormodalcontext";
import { useModal } from "../../context/modalcontext";
import { useSubContext } from "../../context/subscriptioncontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { CancelSubscriptionApi, GetPausedDatesApi } from "../../services/calls";

function isFutureDate(dateString) {
  const inputDate = new Date(dateString);
  const today = new Date();

  inputDate.setHours(0, 0, 0, 0); // normalize input date
  today.setHours(0, 0, 0, 0); // normalize today

  return inputDate > today;
}
export const ActiveSubscriptionCard = ({ data }) => {
  const { showError } = useErrModal();
  console.log("active subscription", data);
  const { storePackageData } = useSubContext();
  console.log("isFutureDate", isFutureDate(data?.startDate));
  const { ShowGlobalModal } = useModal();
  const { width } = Dimensions.get("window");
  const isTablet = width >= 768;
  const [shoModal, setShoModal] = useState(false);
  const { data: pauseddays } = useQuery({
    queryKey: ["pauseddays", data?.subscriptionId],
    queryFn: () => GetPausedDatesApi(data?.subscriptionId),
    enabled: !!data?.subscriptionId,
    refetchOnMount: true,
  });
  const CancelSubMutation = useCustomMutation(
    CancelSubscriptionApi,
    "subscriptionstatus"
  );
  useMutationEffect({
    isSuccess: CancelSubMutation.isSuccess,
    isError: CancelSubMutation.isError,
    onSuccess: async () => {
      const successData = CancelSubMutation;
      const statusCode = CancelSubMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("sdfdfddf");
        router.replace({
          pathname: "/paymentfailed",
          params: { cancelled: "true" },
        });
      }
    },
    onError: () => {
      const errorMsg =
        CancelSubMutation.error?.response?.data?.message ||
        "Internal server error";
      showError(errorMsg);
    },
  });

  return (
    <View className="self-center my-3 mb-4 relative">
      <View
        className="self-center"
        style={{
          width: width - 50,
          height: isFutureDate(data?.startDate)
            ? isTablet
              ? width * 0.3
              : width * 0.6
            : isTablet
              ? width * 0.25
              : width * 0.5,
        }}
      >
        <Image
          source={images.activesub}
          className="w-full h-full relative"
          resizeMode="cover"
        />
        <View className="absolute  left-3" style={{ top: 24 }}>
          <Text className="font-nunitoMedium text-[16px] font-nunitoBold">
            Active Service
          </Text>
          <Text className="py-2 text-[14px] text-gray-700 font-nunitoMedium">
            {data?.carePackage}: {data?.hours} hrs
          </Text>
          <Text className="pb-2 text-[13px] text-gray-700 font-nunitoMedium">
            Slot: {data?.timeSlot}{" "}
          </Text>
        </View>
        <View className="absolute top-2 right-3 flex flex-col items-end">
          {data?.daysPaused > 0 && (
            <TouchableOpacity onPress={() => setShoModal(true)}>
              <Text className="text-[14px] underline text-primary font-nunitoRegular">
                Days Paused
              </Text>
            </TouchableOpacity>
          )}
          <View className="mt-4 flex flex-row gap-x-2">
            <View className="items-start">
              <Text className="text-[#4225AE] font-bold font-nunitoMedium">
                {data?.daysPaused}
              </Text>
              { }{" "}
              <TouchableOpacity>
                <Text
                  className="text-[12px] font-nunitoMedium"
                  style={{ fontSize: RFValue(9) }}
                >
                  {data?.daysPaused > 1 ? "days" : "day"} paused
                </Text>
              </TouchableOpacity>
            </View>
            <View className="items-start">
              <Text className="text-[#4225AE] font-bold font-nunitoMedium">
                {data?.daysLeft}
              </Text>
              <Text
                className="text-[12px] font-nunitoMedium"
                style={{ fontSize: RFValue(9) }}
              >
                days left
              </Text>
            </View>
          </View>
        </View>

        {!isFutureDate(data?.startDate) ? (
          <View className="absolute bottom-4 w-full">
            <View className="flex-1 flex-row w-full items-center justify-center self-center px-3 gap-x-2">
              <TouchableOpacity
                className={`border-[1px] border-red-500 p-3 rounded-md w-1/2 ${data?.cancelRequest === "pending" && "opacity-40"}`}
                disabled={data?.cancelRequest === "pending"}
                onPress={() => {
                  if (data?.isNurseAssigned) {
                    ShowGlobalModal(
                      true,
                      "Your nurse already assigned",
                      "",
                      () => { },
                      "Ok",
                      false
                    );
                    return;
                  }
                  ShowGlobalModal(
                    true,
                    "Do you wish to cancel your care with us?",
                    "We’d be sad to see you go. Canceling means stepping away from the guidance and gentle support we provide for you and your little one. ",
                    () => router.navigate("/paymentsuccess"),
                    "Continue",
                    true,
                    () => {
                      const payload = {
                        subscriptionId: data?.subscriptionId, // <-- outer data
                      };
                      console.log(payload);
                      CancelSubMutation.mutate(payload);
                    }
                  );
                }}
              >
                <Text
                  className="text-red-500 text-center font-nunitoMedium"
                  style={{ fontSize: RFValue(11) }}
                >
                  {data?.cancelRequest === "pending"
                    ? "Cancellation Pending"
                    : "Cancel Service"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="bg-primary p-3 rounded-md w-1/2"
                onPress={() => {
                  ShowGlobalModal(
                    true,
                    "Ready to Upgrade Your Service?",
                    "Upgrading means more support, more guidance, and more support for your motherhood journey.",
                    () => router.navigate("/paymentsuccess"),
                    "Continue",
                    true,
                    () => {
                      storePackageData({ babyId: data?.babyId });
                      router.replace({
                        pathname: "/(subscription)",
                        params: { babyId: data?.babyId },
                      });
                    }
                  );
                }}
              >
                <Text
                  className="font-nunitoMedium text-white text-center"
                  style={{ fontSize: RFValue(11) }}
                >
                  Upgrade Service
                </Text>
              </TouchableOpacity>
            </View>
            {/* {data?.canUpdateNurseVisit && ( */}
            <TouchableOpacity
              className={`border border-[#EF8323] rounded-lg p-2 my-2 ${data?.isNurseAssigned || !data?.canUpdateNurseVisit
                ? "opacity-45"
                : ""
                }`}
              style={{
                marginHorizontal: 10,
              }}
              disabled={data?.isNurseAssigned || !data?.canUpdateNurseVisit}
              onPress={() => {
                if (data?.isNurseAssigned) {
                  ShowGlobalModal(
                    true,
                    "Nurse Already Allocated",
                    "You cannot change the nurse visit once a nurse has been assigned.",
                    () => { },
                    "Ok",
                    false
                  );
                  return;
                }
                router.navigate({
                  pathname: "/nursevisit",
                  params: {
                    id: data?.subscriptionId,
                    packageId: data?.carePackageId,
                    startDate: data?.startDate,
                    endDate: data?.endDate,
                  },
                });
              }}
            >
              <Text className="text-[#EF8323] text-center font-nunitoMedium">
                Nurse Start Date
              </Text>
            </TouchableOpacity>
            {/* )} */}
          </View>
        ) : (
          <View className="absolute bottom-4 w-full">
            <View className=" flex-1 w-full flex-row items-center justify-center self-center px-3 gap-x-2">
              <TouchableOpacity
                className={`border-[1px] border-primary p-3 w-1/2  rounded-md ${data?.daysPaused >= Number(data?.pauseCount) && "opacity-40"} `}
                disabled={data?.daysPaused >= Number(data?.pauseCount)}
                onPress={() => {
                  if (!data?.isNurseAssigned) {
                    ShowGlobalModal(
                      true,
                      "Nurse Not Assigned",
                      "No nurse has been assigned yet for this visit.",
                      () => { },
                      "Ok",
                      false
                    );
                    return;
                  }
                  ShowGlobalModal(
                    true,
                    "Would you like to pause your care journey?",
                    "We know motherhood can feel overwhelming. Pausing means taking a step back from the gentle guidance and support we’ve been sharing with you.",
                    null,
                    "Continue",
                    true,
                    () => {
                      router.navigate({
                        pathname: "/pausesubscription",
                        params: {
                          id: data?.subscriptionId,
                          endDate: data?.endDate,
                          pauseCount: data?.pauseCount,
                        },
                      });
                    }
                  );
                }}
              >
                <Text
                  className="text-primary text-center font-nunitoMedium"
                  style={{ fontSize: RFValue(11) }}
                >
                  Pause Service
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="bg-primary p-3 rounded-md  w-1/2"
                onPress={() => {
                  if (data?.videoConsultationAllowed === 0) {
                    ShowGlobalModal(
                      true,
                      "Video Consultation Isn’t Included in Your Plan",
                      "We want to support you better! Video consultations are available on higher plans. Upgrade your subscription to unlock this feature.",
                      () => { },
                      "Ok",
                      false,

                    );
                    return;
                  }
                  if (data?.videoConsultationAllowed === data?.videoConsultationsUsed) {
                    ShowGlobalModal(
                      true,
                      "You've Used All Your Video Consultations",
                      "",
                      () => { },
                      "Ok",
                      false,

                    );
                    return;
                  }
                  router.navigate({
                    pathname: "/videoconsultation",
                    params: {
                      subscriptionId: data?.subscriptionId,
                      babyId: data?.babyId,
                      endDate: data?.endDate,
                      carePackageId: data?.carePackageId,
                    }
                  })
                }
                }
              >
                <Text
                  className="font-nunitoMedium text-white text-center"
                  style={{ fontSize: RFValue(11) }}
                >
                  Video Consultation
                </Text>
              </TouchableOpacity>
            </View>
            {/* <TouchableOpacity
              className={`border-[1px] border-red-500 p-3 rounded-md mx-2 mt-2 ${data?.cancelRequest === "pending" && "opacity-40"}`}
              disabled={data?.cancelRequest === "pending"}
              onPress={() => {
                ShowGlobalModal(
                  true, 
                  "Do you wish to cancel your care with us?", 
                  "We’d be sad to see you go. Canceling means stepping away from the guidance and gentle support we provide for you and your little one. ", 
                  () => router.navigate("/paymentsuccess"), 
                  "Continue",
                  true,
                  () => {
                    const payload = {
                      subscriptionId: data?.subscriptionId, // <-- outer data
                    };
                    console.log(payload);
                    CancelSubMutation.mutate(payload);
                  }
                );
              }}
            >
              <Text
                className="text-red-500 text-center font-nunitoMedium"
                style={{ fontSize: RFValue(11) }}
              >
                {data?.cancelRequest === "pending"
                  ? "Cancellation Pending"
                  : "Cancel Service"}
              </Text>
            </TouchableOpacity> */}
          </View>
        )}
      </View>
      <View
        className="flex flex-row items-center gap-x-2 bg-[#C2DCFF] absolute -top-3 px-2 py-1"
        style={{
          backgroundColor: "#C2DCFF",
          borderRadius: 50,
        }}
      >
        <BabyIcon />
        <Text className="font-nunitoMedium">{data?.babyName}</Text>
      </View>

      <Modal
        visible={shoModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShoModal(false)}
      >
        <View
          className="flex-1 justify-center items-center"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        >
          <Pressable
            style={{
              flex: 1,
              width: "100%",
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => setShoModal(false)}
          >
            <View
              className="bg-white mx-4 p-6 rounded-md "
              style={{
                width: "95%",
              }}
              onStartShouldSetResponder={() => true} // <-- prevent clicks inside from closing
            >
              <Text className="text-[16px] font-nunitoMedium text-center mb-2">
                Days Paused Details
              </Text>
              <Text className="text-[#5D5D5D] text-center">
                {" "}
                The Plan has been paused on{" "}
                {pauseddays?.data?.pauseDetails?.length > 0 &&
                  pauseddays?.data?.pauseDetails.map((item, index) => {
                    const isLast =
                      index === pauseddays?.data?.pauseDetails.length - 1;
                    return (
                      <Text key={index} className="text-primary">
                        {item?.pausedOn}
                        {!isLast && ", "}
                      </Text>
                    );
                  })}
              </Text>
            </View>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};
