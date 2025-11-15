import { FontAwesome } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";
import { useErrModal } from "../../context/errormodalcontext";

const CustomCalender = ({
  setPacakgeStartdate,
  setPcakgeDuration,
  noselect,
  minDays
}) => {

  const { showError } = useErrModal();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [CalendarVisible, setCalendarVisible] = useState(false)
  const [activeField, setActiveField] = useState("")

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

    // 1️⃣ First selection → set start date
    if (!startDate) {
      setStartDate(selectedDate);
      setEndDate(null);
      setPacakgeStartdate(selectedDate);
      setPcakgeDuration(null);
      return;
    }

    const start = new Date(startDate);
    const end = new Date(selectedDate);
    const duration = calculateDuration(startDate, selectedDate);

    // 2️⃣ If selecting end date (start selected but end not yet)
    if (startDate && !endDate) {

      // Case A → minDays = 1 → allow same day
      if (Number(minDays) === 1) {
        setEndDate(selectedDate);
        setPcakgeDuration(duration);
        setPacakgeStartdate(startDate);
        return;
      }

      // Case B → minDays > 1 → end must be AFTER start
      if (end <= start) {
        showError("End date must be after start date.");
        return;
      }

      if (duration < Number(minDays)) {
        showError(`Minimum duration should be ${minDays} days.`);
        return;
      }

      // Valid end date
      setEndDate(selectedDate);
      setPcakgeDuration(duration);
      setPacakgeStartdate(startDate);
      return;
    }

    // 3️⃣ If both selected → reset & treat new date as new start
    if (startDate && endDate) {
      setStartDate(selectedDate);
      setEndDate(null);
      setPacakgeStartdate(selectedDate);
      setPcakgeDuration(null);
      return;
    }
  };
  ;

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


  const onDateSelect = (day) => {
    const selected = day.dateString;

    // If selecting Start Date
    if (activeField === "start") {
      setStartDate(selected);
      setEndDate(null); // reset previous end-date
      setPacakgeStartdate(selected);
      setPcakgeDuration(null);

      setCalendarVisible(false);
      setActiveField("");
      return;
    }

    // If selecting End Date
    // If selecting End Date
    if (activeField === "end") {
      if (!startDate) {
        showError("Please select the Start Date first.");
        return;
      }

      const start = new Date(startDate);
      const end = new Date(selected);

      // Case 1: minDays = 1 → allow same day
      if (Number(minDays) === 1) {
        const duration = calculateDuration(startDate, selected); // will be 1 if same day

        setEndDate(selected);
        setPcakgeDuration(duration);

        setCalendarVisible(false);
        setActiveField("");
        return;
      }

      // Case 2: minDays > 1 → end must be AFTER start
      if (end <= start) {
        showError("End date must be after start date.");
        return;
      }

      const duration = calculateDuration(startDate, selected);

      if (duration < Number(minDays)) {
        showError(`Minimum duration should be ${minDays} days.`);
        return;
      }

      setEndDate(selected);
      setPcakgeDuration(duration);

      setCalendarVisible(false);
      setActiveField("");
    }

  };



  return (
    <View className="flex-1 px-4 self-center mt-2 rounded-lg w-full">
      <View className="flex-row justify-around items-center mb-4 gap-x-4">
        <View
        >
          <Text className="text-lg font-nunitoBold text-start mb-2">
            Start Date
          </Text>
          <TouchableOpacity onPress={() => {
            setActiveField("start");
            setCalendarVisible(true);
          }} className="flex-row gap-x-3 items-start shadow-sm mb-4 bg-white p-3 rounded-lg px-3">
            <Ionicons name="calendar-clear" size={24} color="#5F47FF" />
            <Text className="text-lg font-nunitoBold">
              {startDate ? formatDate(startDate) : "dd/mm/yyyy"}
            </Text>
          </TouchableOpacity>
        </View>

        <View>
          <Text className="text-lg font-nunitoBold text-start mb-2">
            End Date
          </Text>
          <TouchableOpacity onPress={() => {
            if (!startDate) {
              showError("Please select Start Date first");
              return;
            }
            setActiveField("end");
            setCalendarVisible(true);
          }} className="flex-row gap-x-3 items-start shadow-sm mb-4 bg-white p-3 rounded-lg px-5">
            <Ionicons name="calendar-clear" size={24} color="#5F47FF" />
            <Text className="text-lg font-nunitoBold">
              {endDate ? formatDate(endDate) : "dd/mm/yyyy"}
            </Text>
          </TouchableOpacity>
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



      <Modal
        visible={CalendarVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => {
          setCalendarVisible(false)
        }}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white m-5 rounded-lg p-4 w-11/12">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold">Select Date of Birth</Text>
              <TouchableOpacity onPress={() => {
                setCalendarVisible(false)
              }}>
                <Ionicons name="close" size={24} color="black" />
              </TouchableOpacity>
            </View>

            <Calendar
              onDayPress={onDateSelect}
              // markedDates={
              //   selectedDate
              //     ? {
              //       [selectedDate]: {
              //         selected: true,
              //         selectedColor: "#5F47FF",
              //         selectedTextColor: "#ffffff",
              //       },
              //     }
              //     : {}
              // }
              minDate={tomorrowStr}
              // maxDate={StopDateStr}
              // Prevent future dates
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
              renderArrow={(direction) => (
                <FontAwesome
                  name={direction === "left" ? "chevron-left" : "chevron-right"}
                  size={18}
                  color="#0033cc"
                />
              )}
            />

            <View className="flex-row justify-end mt-4 gap-x-3">
              <TouchableOpacity
                nPress={() => {
                  setCalendarVisible(false)
                }}
                className="px-4 py-2 rounded-lg bg-gray-200"
              >
                <Text className="text-gray-700">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
};

export default CustomCalender;
