import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View, Modal } from "react-native";
import { Calendar } from "react-native-calendars";

export default CustomDateandAge = () => {
    const [selectedDate, setSelectedDate] = useState(null);
    const [age, setAge] = useState(null);
    const [isCalendarVisible, setIsCalendarVisible] = useState(false);
    
    const today = new Date().toISOString().split("T")[0];
    
  
    
    const onDateSelect = (day) => {
        setSelectedDate(day.dateString);
        setIsCalendarVisible(false);
    };
    
    const openCalendar = () => {
        setIsCalendarVisible(true);
    };
    
    const closeCalendar = () => {
        setIsCalendarVisible(false);
    };
    
    const formatDate = (dateString) => {
        if (!dateString) return "Select Date";
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };
    
    return (
        <View className="m-3 flex-1 flex-row gap-x-3 items-center">
            <View className="flex-1">
                <Text className="font-medium text-[14px]">Date of Birth *</Text>
                <TouchableOpacity 
                    className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2"
                    onPress={openCalendar}
                >
                    <Ionicons name="calendar-clear" size={20} color="black" />
                    <Text className={selectedDate ? "text-black" : "text-gray-500"}>
                        {formatDate(selectedDate)}
                    </Text>
                </TouchableOpacity>
            </View>
            
            <View className="flex-1">
                <Text className="font-medium text-[14px]">Age *</Text>
                <View className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2">
                    <FontAwesome name="id-card" size={20} color="black" />
                    <TextInput className="flex-1"/>
                </View>
            </View>
            
            {/* Modal Calendar */}
            <Modal
                visible={isCalendarVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={closeCalendar}
            >
                <View className="flex-1 justify-center items-center bg-black/50">
                    <View className="bg-white m-5 rounded-lg p-4 w-11/12">
                        <View className="flex-row justify-between items-center mb-4">
                            <Text className="text-lg font-bold">Select Date of Birth</Text>
                            <TouchableOpacity onPress={closeCalendar}>
                                <Ionicons name="close" size={24} color="black" />
                            </TouchableOpacity>
                        </View>
                        
                        <Calendar
                            onDayPress={onDateSelect}
                            markedDates={selectedDate ? {
                                [selectedDate]: {
                                    selected: true,
                                    selectedColor: "#5F47FF",
                                    selectedTextColor: "#ffffff"
                                }
                            } : {}}
                            maxDate={today} // Prevent future dates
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
                        />
                        
                        <View className="flex-row justify-end mt-4 gap-x-3">
                            <TouchableOpacity 
                                onPress={closeCalendar}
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