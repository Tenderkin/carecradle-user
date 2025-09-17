import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar } from "react-native-calendars";

// ✅ Safe date formatter
const formatDate = (dateString) => {
  if (!dateString) return "Select Date";

  // If it has a T (ISO string), strip time part
  const cleanDate = dateString.split("T")[0]; // "2025-09-01"

  const [year, month, day] = cleanDate.split("-");
  const dateObj = new Date(year, month - 1, day);

  return dateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const calculateAgeInMonths = (dobString) => {
  const [year, month, day] = dobString.split("-");
  const dob = new Date(year, month - 1, day);
  const today = new Date();

  let months = (today.getFullYear() - dob.getFullYear()) * 12;
  months += today.getMonth() - dob.getMonth();

  // if the current day is before DOB day in the month, subtract 1 month
  if (today.getDate() < dob.getDate()) {
    months -= 1;
  }

  return months >= 0 ? months : 0;
};
export default function CustomDateandAge({
  namefordate,
  date,
  setDate,
  err,
  nameforage,
  agevalue,
  setAgevalue,
  ageerr,
}) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);

  useEffect(() => {
    if (date) {
      console.log("date", date);
      setSelectedDate(date); // store raw YYYY-MM-DD
      // setDate(date);
    }
  }, [date]);

  const today = new Date().toISOString().split("T")[0];

  const onDateSelect = (day) => {
    setSelectedDate(day.dateString); // raw YYYY-MM-DD
    setDate(day.dateString);
    const months = calculateAgeInMonths(day.dateString);
    setAgevalue(String(months));
    setIsCalendarVisible(false);
  };
  console.log("formatDate(selectedDate)", formatDate(selectedDate));
  return (
    <View className="m-3 flex-1 flex-row gap-x-3 items-center -mb-1">
      <View className="flex-1">
        <Text className="font-nunitoMedium text-[14px]">Date of Birth *</Text>
        <TouchableOpacity
          className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2"
          onPress={() => setIsCalendarVisible(true)}
        >
          <Ionicons name="calendar-clear" size={20} color="black" />
          <Text className={selectedDate ? "text-black" : "text-gray-500"}>
            {selectedDate ? formatDate(selectedDate) : "Select Date"}
          </Text>
        </TouchableOpacity>
        {err ? (
          <Text className="text-red-500 text-xs mt-1 font-nunitoMedium">
            {err}
          </Text>
        ) : (
          <Text className="mt-1"></Text>
        )}
      </View>

      <View className="flex-1">
        <Text className="font-nunitoMedium text-[14px]">Age *</Text>
        <View
          className="bg-white p-1 mt-2 px-3 rounded-lg flex flex-row items-center gap-x-2"
          style={{
            padding: Platform.OS === "ios" && "11",
          }}
        >
          <FontAwesome name="id-card" size={20} color="black" />
          <TextInput
            className="flex-1"
            value={agevalue}
            placeholder="Age"
            onChangeText={setAgevalue}
            keyboardType="numeric"
            name={nameforage}
            readOnly
          />
        </View>
        {ageerr ? (
          <Text className="text-red-500 text-xs mt-1 font-nunitoMedium">
            {ageerr}
          </Text>
        ) : (
          <Text className="mt-1"></Text>
        )}
      </View>

      {/* Modal Calendar */}
      <Modal
        visible={isCalendarVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsCalendarVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white m-5 rounded-lg p-4 w-11/12">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold">Select Date of Birth</Text>
              <TouchableOpacity onPress={() => setIsCalendarVisible(false)}>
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
              maxDate={today}
              initialDate={selectedDate || today}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
