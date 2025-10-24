import { FontAwesome, Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// ✅ Safe date formatter
const formatDate = (date) => {
  if (!date) return "Select Date";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

// ✅ Age in months calculator
const calculateAgeInMonths = (dob) => {
  const today = new Date();
  let months = (today.getFullYear() - dob.getFullYear()) * 12;
  months += today.getMonth() - dob.getMonth();

  // adjust if day hasn’t reached yet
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
      const parsed = new Date(date);
      setSelectedDate(parsed);
    }
  }, [date]);

  const onDateChange = (event, chosenDate) => {
    if (Platform.OS === "android") {
      setIsCalendarVisible(false); // closes picker after select
    }
    if (chosenDate) {
      setSelectedDate(chosenDate);
      setDate(chosenDate.toISOString().split("T")[0]); // save YYYY-MM-DD
      setAgevalue(String(calculateAgeInMonths(chosenDate)));
    }
  };

  return (
    <View className="m-3 flex-1 flex-row gap-x-3 items-center -mb-1">
      {/* Date of Birth */}
      <View className="flex-1">
        <Text className="font-nunitoMedium text-[14px]">Date of Birth *</Text>
        <TouchableOpacity
          className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2"
          onPress={() => setIsCalendarVisible(true)}
        >
          <Ionicons name="calendar-clear" size={20} color="#5F47FF" />
          <Text className={selectedDate ? "text-black" : "text-gray-500"}>
            {selectedDate && date ? formatDate(selectedDate) : "Select Date"}
          </Text>
        </TouchableOpacity>
        {err && !date && !date ? (
          <Text className="text-red-500 text-xs mt-1 font-nunitoMedium">
            {err}
          </Text>
        ) : (
          <Text className="mt-1"></Text>
        )}
      </View>

      {/* Age */}
      <View className="flex-1">
        <Text className="font-nunitoMedium text-[14px]">Age (months) *</Text>
        <View
          className="bg-white p-1 mt-2 px-3 rounded-lg flex flex-row items-center gap-x-2"
          style={{
            padding: Platform.OS === "ios" ? 11 : 8,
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
            editable={false} // prevent manual edit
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

      {/* Date Picker Modal */}
      {isCalendarVisible && (
        Platform.OS === "ios" ? (
          <Modal transparent animationType="slide">
            <View className="flex-1 justify-end bg-black/40">
              <View className="bg-white p-4 rounded-t-2xl">
                {/* Header (Cancel / Done buttons) */}
                <View className="flex flex-row justify-between items-center mb-2">
                  <TouchableOpacity onPress={() => setIsCalendarVisible(false)}>
                    <Text className="text-primary text-sm font-medium">Cancel</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      setIsCalendarVisible(false);
                      // Optional: trigger confirm logic here
                    }}
                  >
                    <Text className="text-primary text-sm font-medium">Done</Text>
                  </TouchableOpacity>
                </View>

                {/* Date Picker */}
                <DateTimePicker
                  value={selectedDate || new Date()}
                  mode="date"
                  display="spinner"
                  maximumDate={new Date()} // Prevent future DOB
                  onChange={(event, date) => {
                    if (date) onDateChange(event, date);
                  }}
                />
              </View>
            </View>
          </Modal>
        ) : (
          <DateTimePicker
            value={selectedDate || new Date()}
            mode="date"
            display="default"
            maximumDate={new Date()} // Prevent future DOB
            onChange={onDateChange}
          />
        )
      )}

    </View>
  );
}
