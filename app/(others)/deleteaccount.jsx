import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { RadioButton } from "react-native-paper";
import CustomHeader from "../../components/customHeader";
import CustomButton from "../../components/custombutton";
export default function Deleteaccount() {
  const options = [
    "Booking process was complicated",
    "App is difficult to use",
    "Found an alternative service",
    "Prices are too high",
    "I’m not satisfied with customer support",
    "Other (please specify)",
  ];
  const [reason, setReason] = useState("");
  return (
    <View className="flex-1 bg-background">
      <CustomHeader title={"Delete Account"} />
      <View className="p-3 m-3  flex-1 relative">
        {options.map((item, index) => {
          return (
            <TouchableOpacity
              onPress={() => setReason(item)}
              key={index}
              className="flex flex-row items-center gap-x-4"
            >
              <RadioButton
                value="first"
                status={reason === item ? "checked" : "unchecked"}
                onPress={() => setReason(item)}
              />
              <Text>{item}</Text>
            </TouchableOpacity>
          );
        })}

        {reason === "Other (please specify)" && (
          <View className="my-4">
            <Text className="text-[15px] font-interMedium">
              Please Specify Here *
            </Text>
            <TextInput
              className="bg-[#F6F6F6] rounded-lg p-3"
              style={{ height: 130 }}
              multiline
              textAlignVertical="top"
              placeholder="Type something..."
            />
          </View>
        )}
        <View
          className="absolute w-full self-center"
          style={{
            bottom: 20,
          }}
        >
          <CustomButton label={"Delete "} />
        </View>
      </View>
    </View>
  );
}
