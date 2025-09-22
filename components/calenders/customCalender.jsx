import { FontAwesome } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";

const CustomCalender = ({ count = 30, setPacakgeStartdate, noselect }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showStartdate, setShowStartdate] = useState(null);
  const [showEndate, setShowEnddate] = useState(null);

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  const formatDate = (dateStr) => {
    const [year, month, dayOfMonth] = dateStr.split("-");
    return `${dayOfMonth}/${month}/${year}`;
  };

  const calculateEndDate = (start, count) => {
    const startObj = new Date(start);
    const calculatedEndDate = new Date(startObj);
    calculatedEndDate.setDate(startObj.getDate() + count - 1);
    return calculatedEndDate.toISOString().split("T")[0];
  };

  const onDayPress = (day) => {
    const start = day.dateString;
    const end = calculateEndDate(start, count);

    setStartDate(start);
    setPacakgeStartdate(start);
    setEndDate(end);

    setShowStartdate(formatDate(start));
    setShowEnddate(formatDate(end));
  };

  // 🔥 Recalculate when count changes
  useEffect(() => {
    if (startDate) {
      const newEnd = calculateEndDate(startDate, count);
      setPacakgeStartdate(startDate);
      setEndDate(newEnd);
      setShowEnddate(formatDate(newEnd));
    }
  }, [count]);

  const clearDates = () => {
    setStartDate(null);
    setEndDate(null);
    setShowStartdate(null);
    setShowEnddate(null);
  };

  // Mark selected range
  let markedDates = {};
  if (startDate) {
    markedDates[startDate] = {
      startingDay: true,
      color: "#5F47FF",
      textColor: "#fff",
      selected: true,
      selectedColor: "#5F47FF",
    };
  }
  if (endDate) {
    markedDates[endDate] = {
      endingDay: true,
      color: "#5F47FF",
      textColor: "#fff",
      selected: true,
      selectedColor: "#5F47FF",
    };
    // Fill in-between dates
    let start = new Date(startDate);
    let end = new Date(endDate);
    let current = new Date(start);
    while (current < end) {
      const dateStr = current.toISOString().split("T")[0];
      if (dateStr !== startDate) {
        markedDates[dateStr] = {
          color: "#E8E3FF",
          textColor: "#5F47FF",
        };
      }
      current.setDate(current.getDate() + 1);
    }
  }

  return (
    <View className="flex-1 px-4 self-center mt-5 rounded-lg w-full ">
      <View className="flex-row justify-around items-center mb-4 gap-x-4">
        <View>
          <Text className="text-lg font-bold text-start mb-2">Start Date</Text>
          <View className="flex-row gap-x-3 items-start shadow-sm mb-4 bg-white p-3 rounded-lg px-3">
            <Ionicons name="calendar-clear" size={24} color="black" />
            <Text className="text-lg font-nunitoBold">
              {startDate ? showStartdate : "dd/mm/yyyy"}
            </Text>
          </View>
        </View>
        <View>
          <Text className="text-lg font-bold text-start mb-2">End Date</Text>
          <View className="flex-row gap-x-3 items-start shadow-sm mb-4 bg-white p-3 rounded-lg px-5">
            <Ionicons name="calendar-clear" size={24} color="black" />
            <Text className="text-lg font-nunitoBold">
              {endDate ? showEndate : "dd/mm/yyyy"}
            </Text>
          </View>
        </View>
      </View>

      <Calendar
        onDayPress={onDayPress}
        markedDates={markedDates}
        markingType={"period"}
        minDate={tomorrowStr}
        style={{ marginHorizontal: 14 }}
        theme={{
          selectedDayBackgroundColor: "#ECEEFF",
          selectedDayTextColor: "#ffffff",
          todayTextColor: "#d9e1e8",
          dayTextColor: "#2d4150",
          textDisabledColor: "#d9e1e8",
          dotColor: "#5F47FF",
          selectedDotColor: "#ffffff",
          arrowColor: "#5F47FF",
          monthTextColor: "#2d4150",
          indicatorColor: "#ECEEFF",
          textDayFontSize: 16,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 13,
        }}
        renderArrow={(direction) => (
          <FontAwesome
            name={direction === "left" ? "chevron-left" : "chevron-right"}
            size={18}
            color="#0033cc"
          />
        )}
      />

      {startDate && (
        <TouchableOpacity className="mt-4 mb-7 mx-5" onPress={clearDates}>
          <Text className="text-center text-red-500 font-nunitoMedium p-3 bg-red-50 rounded-lg">
            Clear Selection
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CustomCalender;
