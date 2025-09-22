import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import { Calendar } from "react-native-calendars";

const FreeTrailCalender = ({ setFreeTrailDate, setShowDate }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const { width } = Dimensions.get("window");

  // Today
  const today = new Date();

  // Tomorrow = minDate
  const minDateObj = new Date();
  // minDateObj.setDate(today.getDate());
  minDateObj.setDate(today.getDate() + 1);
  const minDateStr = minDateObj.toISOString().split("T")[0];

  // 3 days after today = maxDate
  const maxDateObj = new Date();
  maxDateObj.setDate(today.getDate() + 3);
  const maxDateStr = maxDateObj.toISOString().split("T")[0];

  const onDayPress = (day) => {
    setSelectedDate(day.dateString);
    setFreeTrailDate(day.dateString);
    const [year, month, dayOfMonth] = day.dateString.split("-");
    const formattedDate = `${dayOfMonth}/${month}/${year}`;
    setShowDate(formattedDate);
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
      <Calendar
        onDayPress={onDayPress}
        markedDates={markedDates}
        minDate={minDateStr} // start from tomorrow
        // maxDate={maxDateStr} // up to 3 days from today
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

export default FreeTrailCalender;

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
