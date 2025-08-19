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
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AboutApp from "../../../assets/svgs/aboutapp";
import BabyIcon from "../../../assets/svgs/baby";
import SubscriptionIcon from "../../../assets/svgs/subIcon";

import CustomHeader from "../../../components/customHeader";
import CustomButton from "../../../components/custombutton";

import images from "../../../constants/images";
import DashedLineIcon from "../../../helpers/dashedLine";

export default function Index() {
  const { width } = Dimensions.get("window");
  const [items] = useState([
    {
      name: "Terms & Condition",
      icon: <Foundation name="info" size={26} color="black" />,
      route: "",
    },
    {
      name: "Privacy Policy",
      icon: <MaterialIcons name="privacy-tip" size={25} color="black" />,
      route: "",
    },
    {
      name: "About App",
      icon: <AboutApp />,
      route: "",
    },
    {
      name: "Help & Support",
      icon: <Entypo name="help-with-circle" size={24} color="black" />,
      route: "",
    },
    {
      name: "Subscription Details",
      icon: <SubscriptionIcon color={"black"} size={18} />,
      route: "",
    },
    {
      name: "Delete Account",
      icon: <MaterialIcons name="delete" size={26} color="black" />,
      route: "",
    },
  ]);
  return (
    <ScrollView
      className="flex-1 bg-[#f8f8ff]"
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      <CustomHeader title="Profile" notification={true} />
      <View className="flex-1 mt-4 mx-4">
        <View
          className="bg-white shadow-md rounded-lg"
          style={{ padding: 15, elevation: 6 }}
        >
          <Text className="text-[20px] font-medium mb-2">UserName</Text>
          <Text className="text-[20px] text-[#5D5D5D]">+9163455656</Text>
        </View>

        <View className="flex flex-row  gap-x-3">
          <View className="flex-1" style={{ height: width * 0.45 }}>
            <TouchableOpacity>
              <Image
                source={images.frame}
                className="w-full h-full relative "
                resizeMode="cover"
              />
              <View className="absolute " style={{ top: 18, left: 18 }}>
                <Text className="font-medium text-[14px]">My</Text>
                <Text className="font-medium text-[14px]">Profile Details</Text>
              </View>
              <View className="absolute " style={{ bottom: 60, left: 20 }}>
                <FontAwesome5 name="user-alt" size={17} color="#5F47FF" />
              </View>
            </TouchableOpacity>
          </View>
          <View className="flex-1 h-40" style={{ height: width * 0.45 }}>
            <TouchableOpacity>
              <Image
                source={images.frame}
                className="w-full h-full relative"
                resizeMode="cover"
              />
              <View className="absolute " style={{ top: 18, left: 18 }}>
                <Text className="font-medium text-[14px]">User</Text>
                <Text className="font-medium text-[14px]">Master Data</Text>
              </View>
              <View className="absolute " style={{ bottom: 60, left: 20 }}>
                <View className="flex flex-row items-center">
                  <BabyIcon />
                  <Text className="ml-2 font-bold text-[#5F47FF]">3</Text>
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
              <>
                <TouchableOpacity
                  key={index}
                  style={{
                    paddingVertical: 10,
                    justifyContent: "space-between",
                  }}
                  className="flex flex-row items-center justify-between py-5 pb-3 gap-x-3 mb-2 border-b border-[#E5E5E5]"
                >
                  <View className="flex flex-row items-center gap-x-3">
                    <View className="">{item.icon}</View>
                    <Text className="text-[16px] font-medium">{item.name}</Text>
                  </View>
                  <Entypo name="chevron-right" size={24} color="black" />
                </TouchableOpacity>
                {index !== items.length - 1 && <DashedLineIcon />}
              </>
            );
          })}
        </View>
        <CustomButton label="Logout" buttonstyles={"mt-10"} />
      </View>
    </ScrollView>
  );
}
