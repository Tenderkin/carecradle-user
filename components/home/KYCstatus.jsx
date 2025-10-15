import { Text, TouchableOpacity } from "react-native";
import DangerIcon from "../../assets/svgs/danger";

export const KYCStatus = ({ onPress, message, disable }) => {
  return (
    <TouchableOpacity
      disabled={disable}
      className="flex flex-row items-center bg-[#FFCACA] mx-8  p-2 gap-x-3 px-4 mb-3"
      style={{
        borderRadius: 5,
      }}
      onPress={onPress}
    >
      <DangerIcon />
      <Text className="font-nunitoMedium text-[#ED0000] text-md">
        {message}
      </Text>
    </TouchableOpacity>
  );
};
