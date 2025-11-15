import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";

const NurseVisitCalender = ({ setSelectedKYCDate, startDate, endDate }) => {
  console.log("start date in calender", startDate, endDate);
  const [selectedDate, setSelectedDate] = useState(null);
  const { width } = Dimensions.get("window");
  // Today
  const today = new Date(startDate).toISOString().split("T")[0];
  const StopDate = new Date(endDate);

  const onDayPress = (day) => {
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
  const formatDate = (dateStr) => {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
  };

  const isTomorrow = (dateStr) => {
    const selected = new Date(dateStr);
    const today = new Date();

    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    return selected.toDateString() === tomorrow.toDateString();
  };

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
            {selectedDate ? formatDate(selectedDate) : "dd/mm/yyyy"}
          </Text>
        </View>
      </View>

      <Calendar
        onDayPress={onDayPress}
        markedDates={markedDates}
        // minDate={
        //   startDate
        //     ? typeof startDate === "string"
        //       ? startDate
        //       : new Date(startDate).toISOString().split("T")[0]
        //     : undefined
        // }
        minDate={
          startDate
            ? isTomorrow(startDate)
              ? (() => {
                const d = new Date(startDate);
                d.setDate(d.getDate() + 1);
                return d.toISOString().split("T")[0];
              })()
              : startDate
            : undefined
        }

        // maxDate={StopDate.toISOString().split("T")[0]}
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

export default NurseVisitCalender;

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
