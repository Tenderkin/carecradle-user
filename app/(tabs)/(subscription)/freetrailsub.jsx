import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import FreeTrailCalender from "../../../components/calenders/freetrailcalender";
import CustomButton from "../../../components/custombutton";
import CustomHeader from "../../../components/customHeader";
import { AllTimeSlots } from "../../../components/subscription/AllTimeSlots";
export default function FreeTrailSub() {
  const [freeTrailDate, setFreeTrailDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  return (
    <>
      <CustomHeader />
      <ScrollView
        className="flex-1 bg-background px-3"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Text className="p-3 pt-7 font-interMedium text-[2opx]">
          Select Date & Time Slots
        </Text>
        <View className="bg-white p-3 flex flex-row items-center gap-x-2 px-3 rounded-lg">
          <Ionicons name="calendar-clear" size={20} color="black" />
          <Text>{freeTrailDate ? freeTrailDate : "Select date"}</Text>
        </View>
        <FreeTrailCalender setFreeTrailDate={setFreeTrailDate} />
        <AllTimeSlots
          setSelectedTimeSlot={setSelectedTimeSlot}
          selectedTimeSlot={selectedTimeSlot}
        />
        <CustomButton
          label="Continue"
          buttonstyles={"mt-10 mb-20"}
          textstyle={"font-interMedium text-white"}
        />
      </ScrollView>
    </>
  );
}
