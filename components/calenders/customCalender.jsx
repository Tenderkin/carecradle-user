import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";

const CustomCalender = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const today = new Date().toISOString().split("T")[0];
  const onDayPress = (day) => {
    if (!startDate || (startDate && endDate)) {
      // Start a new range
      setStartDate(day.dateString);
      setEndDate(null);
    } else if (startDate && !endDate) {
      // Set end date
      if (day.dateString < startDate) {
        // If user selects a date before startDate, swap
        setEndDate(startDate);
        setStartDate(day.dateString);
      } else {
        setEndDate(day.dateString);
      }
    }
  };

  const clearDates = () => {
    setStartDate(null);
    setEndDate(null);
  };

  // Mark selected range
  let markedDates = {};
  if (startDate) {
    markedDates[startDate] = {
      startingDay: true,
      color: "#ECEEFF",
      textColor: "#fff",
    };
  }
  if (endDate) {
    markedDates[endDate] = {
      endingDay: true,
      color: "#ECEEFF",
      textColor: "#fff",
    };

    // Fill dates in between
    let start = new Date(startDate);
    let end = new Date(endDate);
    let current = new Date(start);

    while (current < end) {
      const dateStr = current.toISOString().split("T")[0];
      if (dateStr !== startDate) {
        markedDates[dateStr] = { color: "#ECEEFF", textColor: "#0033cc" };
      }
      current.setDate(current.getDate() + 1);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calendar</Text>

      <View style={styles.selectedDatesContainer}>
        <Text style={styles.dateText}>Start Date: {startDate || ""}</Text>
        <Text style={styles.dateText}>End Date: {endDate || ""}</Text>
      </View>

      <Calendar
        onDayPress={onDayPress}
        markedDates={markedDates}
        markingType={"period"} // Required for range style
        minDate={today}
      />
    </View>
  );
};

export default CustomCalender;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  selectedDatesContainer: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateText: { fontSize: 16, marginBottom: 10, color: "#ECEEFF" },
});
