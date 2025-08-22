import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";
import CustomHeader from "../../components/customHeader";
import CustomButton from "../../components/custombutton";
export default function Videoconsultation() {
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const today = new Date().toISOString().split("T")[0];

  const onDateSelect = (day) => {
    setSelectedDate(day.dateString);
    setIsCalendarVisible(false);
  };

  const openCalendar = () => {
    setIsCalendarVisible(true);
  };

  const closeCalendar = () => {
    setIsCalendarVisible(false);
  };
  const formatDate = (dateString) => {
    if (!dateString) return "Select Date";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };
  return (
    <ScrollView className="flex-1 bg-background p-3">
      <CustomHeader title={"Scheduled Video Consultantion"} />
      <View className="p-3 m-3">
        <Text className="font-interMedium text-[18px]">Select Date</Text>
        <TouchableOpacity
          onPress={openCalendar}
          className="flex flex-row justify-between p-3 border-gray-700 border-[1px] my-3 rounded-lg"
        >
          <Text> {formatDate(selectedDate)}</Text>
          <FontAwesome5 name="calendar-day" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-[#454545] text-sm">
          * Video Consultation will be for 45 min.
        </Text>
        <Text className="font-interMedium text-[18px] mt-7">Select Time</Text>
        <TouchableOpacity
          className={`${selectedTime ? "bg-[#DDE0FF] border-[1px] border-primary" : "bg-white"} rounded-lg px-7 py-3`}
          onPress={() => setSelectedTime("ghgh")}
        >
          <Text className={`${selectedTime ? "text-primary" : "text-black"}`}>
            11.00 AM
          </Text>
        </TouchableOpacity>
      </View>
      <CustomButton label={"Request Consultation"} buttonstyles={"mx-5"} />
      <Modal
        visible={isCalendarVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={closeCalendar}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white m-5 rounded-lg p-4 w-11/12">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold">Select Date of Birth</Text>
              <TouchableOpacity onPress={closeCalendar}>
                <Ionicons name="close" size={24} color="black" />
              </TouchableOpacity>
            </View>

            <Calendar
              onDayPress={onDateSelect}
              markedDates={
                selectedDate
                  ? {
                      [selectedDate]: {
                        selected: true,
                        selectedColor: "#5F47FF",
                        selectedTextColor: "#ffffff",
                      },
                    }
                  : {}
              }
              maxDate={today} // Prevent future dates
              theme={{
                selectedDayBackgroundColor: "#5F47FF",
                selectedDayTextColor: "#ffffff",
                todayTextColor: "#5F47FF",
                dayTextColor: "#2d4150",
                textDisabledColor: "#d9e1e8",
                arrowColor: "#5F47FF",
                monthTextColor: "#2d4150",
                indicatorColor: "#5F47FF",
                textDayFontFamily: "System",
                textMonthFontFamily: "System",
                textDayHeaderFontFamily: "System",
                textDayFontSize: 16,
                textMonthFontSize: 18,
                textDayHeaderFontSize: 13,
              }}
            />

            <View className="flex-row justify-end mt-4 gap-x-3">
              <TouchableOpacity
                onPress={closeCalendar}
                className="px-4 py-2 rounded-lg bg-gray-200"
              >
                <Text className="text-gray-700">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
