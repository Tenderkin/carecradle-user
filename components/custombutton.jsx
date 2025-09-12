import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

export default function Custombutton({
  label,
  buttonstyles,
  onPress,
  textstyle,
  disable = false,
  buttonColor = false,
  loading,
}) {
  return (
    <TouchableOpacity
      className={`${!buttonColor && "bg-primary"} py-3 rounded-md ${buttonstyles} `}
      onPress={onPress}
      disabled={disable}
    >
      {loading ? (
        <ActivityIndicator color={"#ffff"} className="self-center" />
      ) : (
        <Text
          className={` text-center text-[14px] text-[#FEF2F2] ${textstyle}`}
          style={{
            fontFamily: "nunitoRegular",
          }}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}
