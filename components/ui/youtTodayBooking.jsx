import { Text, View } from "react-native"
import { TodayBookingCard } from "../home/todaybooking"



export const YourTodayBokkings = () => {
    return (
        <View className="bg-white p-4 mx-4 rounded-lg mb-6">
            <Text className="font-medium mb-5">Your Today’s Booking</Text>
            <TodayBookingCard />
        </View>
    )
}