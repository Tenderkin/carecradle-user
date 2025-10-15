import { FontAwesome } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";
import { useErrModal } from "../../context/errormodalcontext";

const CustomCalender = ({
  setPacakgeStartdate,
  setPcakgeDuration,
  noselect,
}) => {
  const { showError } = useErrModal();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  const formatDate = (dateStr) => {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
  };
  const calculateDuration = (start, end) => {
    const startObj = new Date(start);
    const endObj = new Date(end);
    const diffTime = endObj.getTime() - startObj.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const onDayPress = (day) => {
    const selectedDate = day.dateString;

    // if no start date, set it
    if (!startDate) {
      setStartDate(selectedDate);
      setEndDate(null);
      setPacakgeStartdate(selectedDate);
      setPcakgeDuration(null);
      return;
    }

    // if startDate exists but no endDate yet
    if (startDate && !endDate) {
      const duration = calculateDuration(startDate, selectedDate);

      if (new Date(selectedDate) <= new Date(startDate)) {
        showError("End date must be after start date.");
        // Alert.alert("Invalid selection", "");
        return;
      }

      if (duration < 7) {
        showError("Minimum duration should be 7 days.");
        // Alert.alert("Invalid duration", "");
        return;
      }

      setEndDate(selectedDate);
      setPcakgeDuration(duration);
      setPacakgeStartdate(startDate);
    }

    // if both already selected, reset and start over
    if (startDate && endDate) {
      setStartDate(selectedDate);
      setEndDate(null);
      setPacakgeStartdate(selectedDate);
      setPcakgeDuration(null);
    }
  };

  const clearDates = () => {
    setStartDate(null);
    setEndDate(null);
    setPacakgeStartdate(null);
    setPcakgeDuration(null);
  };

  // Mark selected range
  let markedDates = {};
  if (startDate) {
    markedDates[startDate] = {
      startingDay: true,
      color: "#5F47FF",
      textColor: "#fff",
    };
  }

  if (endDate) {
    markedDates[endDate] = {
      endingDay: true,
      color: "#5F47FF",
      textColor: "#fff",
    };

    let current = new Date(startDate);
    let end = new Date(endDate);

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
    <View className="flex-1 px-4 self-center mt-2 rounded-lg w-full">
      <View className="flex-row justify-around items-center mb-4 gap-x-4">
        <View>
          <Text className="text-lg font-nunitoBold text-start mb-2">
            Start Date
          </Text>
          <View className="flex-row gap-x-3 items-start shadow-sm mb-4 bg-white p-3 rounded-lg px-3">
            <Ionicons name="calendar-clear" size={24} color="black" />
            <Text className="text-lg font-nunitoBold">
              {startDate ? formatDate(startDate) : "dd/mm/yyyy"}
            </Text>
          </View>
        </View>

        <View>
          <Text className="text-lg font-nunitoBold text-start mb-2">
            End Date
          </Text>
          <View className="flex-row gap-x-3 items-start shadow-sm mb-4 bg-white p-3 rounded-lg px-5">
            <Ionicons name="calendar-clear" size={24} color="black" />
            <Text className="text-lg font-nunitoBold">
              {endDate ? formatDate(endDate) : "dd/mm/yyyy"}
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
          todayTextColor: "#5F47FF",
          dayTextColor: "#2d4150",
          textDisabledColor: "#d9e1e8",
          arrowColor: "#5F47FF",
          monthTextColor: "#2d4150",
        }}
        renderArrow={(direction) => (
          <FontAwesome
            name={direction === "left" ? "chevron-left" : "chevron-right"}
            size={18}
            color="#0033cc"
          />
        )}
      />

      {(startDate || endDate) && (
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
