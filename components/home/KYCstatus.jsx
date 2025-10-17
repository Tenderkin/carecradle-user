import { Text, TouchableOpacity, View } from "react-native";
import DangerIcon from "../../assets/svgs/danger";

export const KYCStatus = ({ onPress, message, disable, clickHere }) => {
  return (
    <TouchableOpacity
      disabled={disable}
      className="flex flex-row justify-between items-center bg-[#FFCACA] mx-8  p-2 gap-x-3 px-4 mb-3"
      style={{
        borderRadius: 5,
      }}
      onPress={onPress}
    >
      <View className="flex flex-row items-center gap-x-2">
        <DangerIcon />
        <Text className="font-nunitoMedium text-[#ED0000] text-md">
          {message}
        </Text>
      </View>
      {clickHere && (
        <View>
          <Text
            className="text-primary underline font-nunitoMedium"
            style={{
              fontSize: 11,
            }}
          >
            Click here
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
