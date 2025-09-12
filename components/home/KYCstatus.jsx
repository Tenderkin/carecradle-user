import { Text, View } from "react-native";
import DangerIcon from "../../assets/svgs/danger";

export const KYCStatus = () => {
  return (
    <View
      className="flex flex-row items-center bg-[#FFCACA] mx-8  p-2 gap-x-3 px-4 mb-3"
      style={{
        borderRadius: 5,
      }}
    >
      <DangerIcon />
      <Text className="font-nunitoMedium text-[#ED0000] text-md">
        Your KYC is not verified yet!
      </Text>
    </View>
  );
};
