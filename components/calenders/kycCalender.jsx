import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";

const CustomCalendar = ({ setSelectedKYCDate, startDate }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDate, setShowDate] = useState(null);
  const { width } = Dimensions.get("window");
  const [minDateStr, setMinDateStr] = useState("");
  const [maxDateStr, setMaxDateStr] = useState("");
  const [currentMonth, setCurrentMonth] = useState("");
  const [calendarKey, setCalendarKey] = useState(0);

  useEffect(() => {
    function CheckStartDate() {
      let minDateObj, maxDateObj, currentDateObj;

      if (startDate) {
        currentDateObj = new Date(startDate);
        currentDateObj.setDate(currentDateObj.getDate());

        minDateObj = new Date(currentDateObj);
        maxDateObj = new Date(currentDateObj);
        maxDateObj.setDate(currentDateObj.getDate() + 2);
      } else {
        const today = new Date();
        currentDateObj = new Date(today);
        currentDateObj.setDate(today.getDate() + 1);

        minDateObj = new Date(today);
        minDateObj.setDate(today.getDate() + 1);

        maxDateObj = new Date(today);
        maxDateObj.setDate(today.getDate() + 3);
      }

      const currentMonthStr = currentDateObj.toISOString().split("T")[0];
      const minDateStr = minDateObj.toISOString().split("T")[0];
      const maxDateStr = maxDateObj.toISOString().split("T")[0];

      setCurrentMonth(currentMonthStr);
      setMinDateStr(minDateStr);
      setMaxDateStr(maxDateStr);
      // Force calendar to re-render with new month
      setCalendarKey((prev) => prev + 1);
    }

    CheckStartDate();
  }, [startDate]);

  const onDayPress = (day) => {
    const [year, month, dayOfMonth] = day.dateString.split("-");
    const formattedDate = `${dayOfMonth}/${month}/${year.slice(2)}`;
    setShowDate(formattedDate);
    setSelectedDate(day.dateString);
    setSelectedKYCDate(day.dateString);
  };

  const markedDates = selectedDate
    ? {
        [selectedDate]: {
          selected: true,
          selectedColor: "#ECEEFF",
          selectedTextColor: "#0033cc",
        },
      }
    : {};

  return (
    <View style={styles.container}>
      <View style={{ marginBottom: 10 }}>
        <Text className="text-[15px] font-nunitoMedium">Select Date</Text>
        <View
          className="flex flex-row items-center p-3 px-5 bg-white gap-x-3 rounded-lg"
          style={{ width: width * 0.4 }}
        >
          <Ionicons name="calendar-clear" size={24} color="black" />
          <Text className="text-[15px]">
            {selectedDate ? showDate : "dd/mm/yyyy"}
          </Text>
        </View>
      </View>

      {currentMonth && (
        <Calendar
          key={calendarKey}
          current={currentMonth}
          onDayPress={onDayPress}
          markedDates={markedDates}
          minDate={minDateStr}
          maxDate={maxDateStr}
          disableAllTouchEventsForDisabledDays={true}
          hideArrows={true}
          theme={{
            todayTextColor: "#999",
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
      )}
    </View>
  );
};

export default CustomCalendar;

const styles = StyleSheet.create({
  container: { padding: 20 },
});
