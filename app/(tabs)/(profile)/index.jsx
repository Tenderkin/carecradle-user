import {
  Entypo,
  FontAwesome5,
  Foundation,
  MaterialIcons,
} from "@expo/vector-icons";
import { useState } from "react";
import {
  Dimensions,
  Image,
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
import CustomHeader from "../../../components/customHeader";
import CustomButton from "../../../components/custombutton";
import images from "../../../constants/images";
import { useAuth } from "../../../context/authContext";
import { useModal } from "../../../context/modalcontext";
import DashedLineIcon from "../../../helpers/dashedLine";
export default function Index() {
  const { width } = Dimensions.get("window");
  const { ShowGlobalModal } = useModal();
  const { HandleLogout, profileData, notficationCount } = useAuth();
  const [items] = useState([
    {
      name: "Terms & Condition",
      icon: <Foundation name="info" size={26} color="black" />,
      route: () => router.navigate("/tandc"),
    },
    {
      name: "Privacy Policy",
      icon: <MaterialIcons name="privacy-tip" size={25} color="black" />,
      route: () => router.navigate("/privacy"),
    },
    {
      name: "About App",
      icon: <AboutApp />,
      route: () => router.navigate("/about"),
    },
    {
      name: "Help & Support",
      icon: <Entypo name="help-with-circle" size={24} color="black" />,
      route: () => router.navigate("/customersupport"),
    },
    {
      name: "Subscription Details",
      icon: <SubscriptionIcon color={"black"} size={18} />,
      route: () => router.navigate("/subscriptiondetails"),
    },
    {
      name: "Delete Account",
      icon: <MaterialIcons name="delete" size={26} color="black" />,
      route: () => router.navigate("/deleteaccount"),
    },
  ]);
  const version = Constants.expoConfig.version ?? "1.1.1";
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
          <Text
            className="text-[16px] font-nunitoMedium mb-2"
            style={{
              fontFamily: "nunitoMedium",
            }}
          >
            {profileData?.profile?.fullName}
          </Text>
          <Text className="text-[14px] text-[#5D5D5D]">
            +91{profileData?.phoneNumber}
          </Text>
        </View>

        <View className="flex flex-row  gap-x-3">
          <View className="flex-1" style={{ height: width * 0.45 }}>
            <TouchableOpacity
              onPress={() =>
                router.navigate({
                  pathname: "/personalinfo",
                  params: { type: "update" },
                })
              }
            >
              <Image
                source={images.frame}
                className="w-full h-full relative "
                resizeMode="cover"
              />
              {/* <ProfileFrameIcon  /> */}
              <View className="absolute " style={{ top: 18, left: 18 }}>
                <Text
                  className="font-nunitoMedium text-[14px]"
                  style={{
                    fontFamily: "nunitoMedium",
                  }}
                >
                  My
                </Text>
                <Text
                  className="font-nunitoMedium text-[14px]"
                  style={{
                    fontFamily: "nunitoMedium",
                  }}
                >
                  Profile Details
                </Text>
              </View>
              <View className="absolute " style={{ bottom: 60, left: 20 }}>
                <FontAwesome5 name="user-alt" size={17} color="#5F47FF" />
              </View>
            </TouchableOpacity>
          </View>
          <View className="flex-1 h-40" style={{ height: width * 0.45 }}>
            <TouchableOpacity
              onPress={() => router.navigate("/usermasterdata")}
            >
              <Image
                source={images.frame}
                className="w-full h-full relative"
                resizeMode="cover"
              />
              <View className="absolute " style={{ top: 18, left: 18 }}>
                <Text
                  className="font-nunitoMedium text-[14px]"
                  style={{
                    fontFamily: "nunitoMedium",
                  }}
                >
                  User
                </Text>
                <Text
                  className="font-nunitoMedium text-[14px]"
                  style={{
                    fontFamily: "nunitoMedium",
                  }}
                >
                  Master Data
                </Text>
              </View>
              <View className="absolute " style={{ bottom: 60, left: 20 }}>
                <View className="flex flex-row items-center">
                  <BabyIcon />
                  <Text className="ml-2 font-bold text-[#5F47FF]">
                    {profileData?.babiesCount}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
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
          onPress={() => {
            ShowGlobalModal(
              true, // show modal
              "“Are You Sure You Want to Logout?”", // title
              "notified", // description
              () => router.navigate("/paymentsuccess"), // event when pressing Yes,
              "Continue", // inital button name
              true, // for 2 buttons
              () => {
                HandleLogout();
              }
            );
          }}
        />

        <View className="items-center my-8 justify-center">
          <Text className="text-sm font-arvoRegular text-gray-400 text-center self-center">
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
