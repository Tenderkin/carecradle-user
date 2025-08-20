import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { Dimensions, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import images from "../../../constants/images";
import BabyDataSvg from "../../../assets/svgs/bd";
import UpdateSlotSvg from "../../../assets/svgs/UpdateSlot";
import BodyBata1 from "../../../assets/svgs/bd1";
import UpdateSlot1 from "../../../assets/svgs/Frame1";
import { ActiveSubscriptionCard } from "../../../components/home/activesubscription";
import { FreeTrailCard } from "../../../components/home/freetrailcard";
import { TodayBookingCard } from "../../../components/home/todaybooking";
import { YourTodayBokkings } from "../../../components/ui/youtTodayBooking";
import { JoinYogaSession } from "../../../components/home/yogasession";
import { KYCStatus } from "../../../components/home/KYCstatus";

export default function Index() {
  const insets = useSafeAreaInsets()
  const { width } = Dimensions.get("window")
  return (
    <ScrollView className="bg-[#f8f8ff] flex-1 " contentContainerStyle={{ paddingBottom: 100 }}>
      <Stack.Screen options={{
        header: () => {
          return (
            <View style={{ paddingTop: insets.top + 15 }} className="flex px-6 bg-[#f8f8ff] flex-row justify-between items-center">
              <View className="flex flex-row items-center gap-x-2">
                <View className="bg-primary p-2 rounded-full">
                  <FontAwesome5 name="user-alt" size={20} color="white" />
                </View>
                <Text className="font-medium text-[16px]">User Name</Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="notifications-sharp" size={24} color="black" />
              </TouchableOpacity>
            </View>
          )
        }
      }} />
      <View className="flex-1 mt-10">
        <ActiveSubscriptionCard />
        <FreeTrailCard />
        <KYCStatus/>
        <View className="flex flex-row items-center justify-between px-10 mb-6">
          <TouchableOpacity className="flex-1 shadow-lg  self-center" >
            <BodyBata1 />
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 shadow-lg" >
            <UpdateSlot1 />
          </TouchableOpacity>
        </View>
        <JoinYogaSession />
        <YourTodayBokkings />
      </View>
    </ScrollView>
  );
}
