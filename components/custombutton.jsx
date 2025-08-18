import { Text, TouchableOpacity } from "react-native";

export default function Custombutton({
  label,
  buttonstyles,
  onPress,
  textstyle,
}) {
  return (
    <TouchableOpacity
      className={`bg-primary py-3 rounded-md ${buttonstyles}`}
      onPress={onPress}
    >
      <Text className={`text-center text-[#FEF2F2] ${textstyle}`}>{label}</Text>
    </TouchableOpacity>
  );
}
