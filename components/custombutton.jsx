import { Text, TouchableOpacity } from "react-native";

export default function Custombutton({
  label,
  buttonstyles,
  onPress,
  textstyle,
  disable = false,
  buttonColor = false,
}) {
  return (
    <TouchableOpacity
      className={`${!buttonColor && "bg-primary"} py-3 rounded-md ${buttonstyles} `}
      onPress={onPress}
      disabled={disable}
    >
      <Text className={`text-center text-[#FEF2F2] ${textstyle}`}>{label}</Text>
    </TouchableOpacity>
  );
}
