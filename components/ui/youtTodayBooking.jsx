import { Text, View } from "react-native";
import { TodayBookingCard } from "../home/todaybooking";

export const YourTodayBokkings = ({ data ,onPress,loading}) => {
  return (
    <View className="bg-white p-4 mx-4 rounded-lg mb-6">
      <Text className="font-nunitoMedium mb-5">Your Today’s Booking</Text>
      {data?.length > 0 &&
        data?.map((item, index) => {
          return <TodayBookingCard key={index} data={item} onPress={onPress} loading={loading}/>;
        })}
    </View>
  );
};
