import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";

const CustomCalendar = ({ setSelectedKYCDate }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDate, setShowDate] = useState(null);
  const { width } = Dimensions.get("window");
  // Today
  const today = new Date();

  // Tomorrow = minDate
  const minDateObj = new Date();
  minDateObj.setDate(today.getDate() + 1);
  const minDateStr = minDateObj.toISOString().split("T")[0];

  // 3 days after today = maxDate
  const maxDateObj = new Date();
  maxDateObj.setDate(today.getDate() + 3);
  const maxDateStr = maxDateObj.toISOString().split("T")[0];

  const onDayPress = (day) => {
    const [year, month, dayOfMonth] = day.dateString.split("-");
    const formattedDate = `${dayOfMonth}/${month}/${year.slice(2)}`;
    setShowDate(formattedDate);
    setSelectedDate(day.dateString);
    setSelectedKYCDate(day.dateString);
  };

  // Mark selected day
  let markedDates = {};
  if (selectedDate) {
    markedDates[selectedDate] = {
      selected: true,
      selectedColor: "#ECEEFF",
      selectedTextColor: "#0033cc",
    };
  }

  return (
    <View style={styles.container}>
      <View style={{ marginBottom: 10 }}>
        <Text className="text-[15px] font-nunitoMedium">Select Date</Text>
        <View
          className="flex flex-row  items-center p-3 px-5 bg-white gap-x-3 rounded-lg"
          style={{ width: width * 0.4 }}
        >
          <Ionicons name="calendar-clear" size={24} color="black" />
          <Text className="text-[15px] ">
            {selectedDate ? showDate : "dd/mm/yyyy"}
          </Text>
        </View>
      </View>

      <Calendar
        onDayPress={onDayPress}
        markedDates={markedDates}
        minDate={minDateStr} // start from tomorrow
        maxDate={maxDateStr} // up to 3 days from today
        disableAllTouchEventsForDisabledDays={true}
        theme={{
          todayTextColor: "#999", // today grayed out
          textSectionTitleColor: "#0033cc",
          selectedDayBackgroundColor: "#ECEEFF",
          arrowColor: "#0033cc",
        }}
        renderArrow={(direction) => (
          <FontAwesome
            name={direction === "left" ? "chevron-left" : "chevron-right"}
            size={18}
            color="#0033cc"
          />
        )}
      />
    </View>
  );
};

export default CustomCalendar;

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  selectedDatesContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  dateText: { fontSize: 16, marginBottom: 10, color: "#0033cc" },
});
