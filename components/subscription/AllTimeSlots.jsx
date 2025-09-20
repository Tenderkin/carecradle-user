import { Text, TouchableOpacity, View } from "react-native";
import ClockIcon from "../../assets/svgs/clock";

export const AllTimeSlots = ({
  slots,
  title = "Select Time Slot",
  desc = "Slots for selected plan",
  selectedTimeSlot,
  setSelectedTimeSlot,
  disableSlots,
}) => {
  return (
    <View className="bg-white p-3 mx-4 rounded-lg">
      <Text className="font-nunitoMedium text-[18px]">{title}</Text>
      {desc && <Text className="text-sm text-[#777777] mt-1">{desc}</Text>}
      <View className="flex flex-row flex-wrap justify-between items-center gap-x-3 gap-y-2 mt-3">
        {slots?.length > 0 &&
          slots.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setSelectedTimeSlot(item);
                }}
                disabled={item === disableSlots}
                className={`flex flex-row items-center ${item === disableSlots && "opacity-45"} gap-x-2 mt-3 ${selectedTimeSlot === item ? "bg-[#DDE0FF] border border-primary" : "bg-[#F6F6F6]"} p-3 rounded-3xl`}
              >
                <ClockIcon
                  color={selectedTimeSlot === item ? "#4225AE" : "#252525"}
                />
                <Text
                  className={`text-[13px] ${selectedTimeSlot === item ? "text-primary" : ""}`}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
      </View>
    </View>
  );
};
