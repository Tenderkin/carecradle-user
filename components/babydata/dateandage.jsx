import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";

// ✅ Safe date formatter
const formatDate = (dateString) => {
  if (!dateString) return "Select Date";
  const [year, month, day] = dateString.split("-");
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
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
    }
  }, [date]);

  const today = new Date().toISOString().split("T")[0];

  const onDateSelect = (day) => {
    setSelectedDate(day.dateString); // raw YYYY-MM-DD
    setDate(day.dateString);
    setIsCalendarVisible(false);
  };

  return (
    <View className="m-3 flex-1 flex-row gap-x-3 items-center">
      <View className="flex-1">
        <Text className="font-interMedium text-[14px]">Date of Birth *</Text>
        <TouchableOpacity
          className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2"
          onPress={() => setIsCalendarVisible(true)}
        >
          <Ionicons name="calendar-clear" size={20} color="black" />
          <Text className={selectedDate ? "text-black" : "text-gray-500"}>
            {selectedDate ? formatDate(selectedDate) : date}
          </Text>
        </TouchableOpacity>
        {err && <Text className="text-red-500 text-xs mt-1">{err}</Text>}
      </View>

      <View className="flex-1">
        <Text className="font-interMedium text-[14px]">Age *</Text>
        <View className="bg-white p-1 mt-2 px-3 rounded-lg flex flex-row items-center gap-x-2">
          <FontAwesome name="id-card" size={20} color="black" />
          <TextInput
            className="flex-1"
            value={agevalue}
            onChangeText={setAgevalue}
            keyboardType="numeric"
            name={nameforage}
          />
        </View>
        {ageerr && <Text className="text-red-500 text-xs mt-1">{ageerr}</Text>}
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
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
