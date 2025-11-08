import {
  Entypo,
  FontAwesome5,
  Foundation,
  MaterialIcons,
} from "@expo/vector-icons";
import { useState } from "react";
import {
  Dimensions,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AboutApp from "../../../assets/svgs/aboutapp";
import BabyIcon from "../../../assets/svgs/baby";
import SubscriptionIcon from "../../../assets/svgs/subIcon";

import Constants from "expo-constants";
import { router } from "expo-router";
import ProfileFrame2Icon from "../../../assets/svgs/ProfileFrame2";
import ProfileFrameIcon from "../../../assets/svgs/profileframe";
import VerifiedIcon from "../../../assets/svgs/verified";
import CustomHeader from "../../../components/customHeader";
import CustomButton from "../../../components/custombutton";
import { useAuth } from "../../../context/authContext";
import { useErrModal } from "../../../context/errormodalcontext";
import { useModal } from "../../../context/modalcontext";
import DashedLineIcon from "../../../helpers/dashedLine";
import { useMutationEffect } from "../../../hooks/ApiHook";
import { useCustomMutation } from "../../../hooks/customMutation";
import { LogoutApi } from "../../../services/calls";
export default function Index() {
  const { width } = Dimensions.get("window");
  const isTablet = width >= 768;
  const { ShowGlobalModal } = useModal();
  const { showError } = useErrModal();
  const { HandleLogout, profileData, notficationCount, settingsData } =
    useAuth();
  const [items] = useState([
    {
      name: "Terms & Conditions",
      icon: <Foundation name="info" size={26} color="black" />,
      route: () => router.navigate("/tandc"),
    },
    {
      name: "Privacy Policy",
      icon: <MaterialIcons name="privacy-tip" size={25} color="black" />,
      route: () => router.navigate("/privacy"),
    },
    // {
    //   name: "Cancellation Policy",
    //   icon: <MaterialIcons name="privacy-tip" size={25} color="black" />,
    //   route: () => router.navigate("/cancellationpolicy"),
    // },
    {
      name: "About Us",
      icon: <AboutApp />,
      route: () => router.navigate("/about"),
    },
    {
      name: "Help & Support",
      icon: <Entypo name="help-with-circle" size={24} color="black" />,
      route: () => router.navigate("/customersupport"),
    },
    {
      name: "Service Details",
      icon: <SubscriptionIcon color={"black"} size={18} />,
      route: () => router.navigate("/subscriptiondetails"),
    },
    {
      name: "Video Consultations",
      icon: <SubscriptionIcon color={"black"} size={18} />,
      route: () => router.navigate("/allconsulations"),
    },
    {
      name: "Delete Account",
      icon: <MaterialIcons name="delete" size={26} color="black" />,
      route: () => {
        ShowGlobalModal(
          true,
          "Are You Sure You Want to Delete?",
          "We’ll be sad to see you go. Deleting your account will remove all your details and your baby’s records permanently. This action cannot be undone.",
          () => {},
          "Subscribe",
          true,
          () => {
            router.navigate("/deleteaccount");
          },
          false,
          "Your active services will also be removed."
        );
      },
    },
  ]);
  const version = Constants.expoConfig.version ?? "1.1.1";

  const LogoutMutation = useCustomMutation(LogoutApi, "Login Success");
  useMutationEffect({
    isSuccess: LogoutMutation.isSuccess,
    isError: LogoutMutation.isError,
    onSuccess: async () => {
      const successData = LogoutMutation;
      console.log("success ", successData?.data?.data);
      const statusCode = LogoutMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        HandleLogout();
      }
    },
    onError: () => {
      console.log("error status", LogoutMutation);
      const errorMsg = LogoutMutation.error?.message || "Internal server error";
      showError(errorMsg);
    },
  });
  return (
    <ScrollView
      className="flex-1 bg-[#f8f8ff]"
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      <CustomHeader
        title="Profile"
        notification={true}
        notficationCount={notficationCount}
      />
      <View className="flex-1 mt-4 mx-4">
        <View
          className="bg-white shadow-md rounded-lg"
          style={{ padding: 15, elevation: 6 }}
        >
          <View className="flex flex-row items-center gap-x-1">
            <Text
              className="text-[16px] font-nunitoMedium mb-2"
              style={{
                fontFamily: "nunitoMedium",
              }}
            >
              {profileData?.profile?.fullName}
            </Text>
            {profileData?.profile?.kycStatus === "accepted" && (
              <Text className="-mt-1">
                <VerifiedIcon />
              </Text>
            )}
          </View>
          <Text className="text-[14px] text-[#5D5D5D]">
            +91{profileData?.phoneNumber}
          </Text>
        </View>
        <View className="flex flex-row gap-x-3">
          <View className="flex-1 " style={{ height: width * 0.45 }}>
            <TouchableOpacity
              onPress={() =>
                router.navigate({
                  pathname: "/personalinfo",
                  params: { type: "update" },
                })
              }
              className="w-full h-full "
            >
              <View className="relative w-full h-full ">
                {profileData?.babiesCount === 0 ? (
                  <ProfileFrame2Icon width="100%" height="100%" />
                ) : (
                  <ProfileFrameIcon width="100%" height="100%" />
                )}
                <View
                  className="absolute"
                  style={{ top: isTablet ? 25 : 18, left: isTablet ? 25 : 18 }}
                >
                  <Text className="font-nunitoMedium text-[14px]">My</Text>
                  <Text className="font-nunitoMedium text-[14px]">
                    Profile Details
                  </Text>
                </View>
                <View
                  className="absolute"
                  style={{
                    bottom: isTablet ? 80 : 60,
                    left: isTablet ? 30 : 20,
                  }}
                >
                  <FontAwesome5 name="user-alt" size={17} color="#5F47FF" />
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {profileData?.babiesCount > 0 && (
            <View className="flex-1" style={{ height: width * 0.45 }}>
              <TouchableOpacity
                onPress={() => router.navigate("/usermasterdata")}
                className="w-full h-full"
              >
                <View className="relative w-full h-full">
                  <ProfileFrameIcon width="100%" height="100%" />
                  <View
                    className="absolute"
                    style={{
                      top: isTablet ? 25 : 18,
                      left: isTablet ? 25 : 18,
                    }}
                  >
                    <Text className="font-nunitoMedium text-[14px]">User</Text>
                    <Text className="font-nunitoMedium text-[14px]">
                      Master Data
                    </Text>
                  </View>
                  <View
                    className="absolute"
                    style={{
                      bottom: isTablet ? 80 : 60,
                      left: isTablet ? 30 : 20,
                    }}
                  >
                    <View className="flex flex-row items-center">
                      <BabyIcon />
                      <Text className="ml-2 font-bold text-[#5F47FF]">
                        {profileData?.babiesCount}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* <View className="border self-center">
          <Fullframe />
        </View> */}
        <View className="bg-white p-3 px-4">
          {items.map((item, index) => {
            return (
              <View key={index}>
                <TouchableOpacity
                  onPress={item.route}
                  style={{
                    paddingVertical: 10,
                    justifyContent: "space-between",
                  }}
                  className="flex flex-row items-center justify-between py-5 pb-3 gap-x-3 mb-2"
                >
                  <View className="flex flex-row items-center gap-x-3">
                    <View className="">{item.icon}</View>
                    <Text className="text-[16px] font-nunitoMedium">
                      {item.name}
                    </Text>
                  </View>
                  <Entypo name="chevron-right" size={24} color="black" />
                </TouchableOpacity>
                {index !== items.length - 1 && <DashedLineIcon />}
              </View>
            );
          })}
        </View>
        <CustomButton
          label="Logout"
          buttonstyles={"mt-10"}
          loading={LogoutMutation.isPending}
          onPress={() => {
            ShowGlobalModal(
              true, // show modal
              "Are You Sure You Want to Logout?",
              "You’ll be logged out, but your care and support for you and your little one will be here when you return.",
              () => router.navigate("/paymentsuccess"), // event when pressing Yes,
              "Continue", // inital button name
              true, // for 2 buttons
              () => {
                LogoutMutation.mutate();
              }
            );
          }}
        />

        <View className="items-center my-8 justify-center">
          <Text className="text-sm font-nunitoRegular text-gray-400 text-center self-center">
            Version {version}
          </Text>

          <View className="flex-row justify-center items-center gap-x-1 mt-1">
            <TouchableOpacity
              onPress={() =>
                Linking.openURL("https://analogueitsolutions.com/")
              }
            >
              <Text className="text-sm font-arvoRegular text-primary underline pt-1 self-center">
                &#169;Analogue IT Solutions
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
