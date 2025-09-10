import { FontAwesome5 } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { TextInput } from "react-native-paper";

export default function InputControl({
  lableName = "First Name",
  placeholder = "Enter ",
  value,
  onChangeText,
  keyboardType = "default",
  error,
  important = false,
  maxLength,
  disabled = false,
  icon = <FontAwesome5 name="user-alt" size={15} color="black" />,
  multiline = false,
  numberofline = 1,
}) {
  return (
    <View style={{ marginVertical: 8 }} className="px-4">
      <Text className="font-interMedium text-[14px] mb-2">
        {lableName} {important && "*"}
      </Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        theme={{
          colors: { background: "#F6F6F6" }, // ✅ correct way
        }}
        activeOutlineColor="#5F47FF"
        style={{ borderWidth: 0 }}
        onChangeText={onChangeText}
        mode="outlined"
        disabled={disabled}
        maxLength={maxLength}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={numberofline}
        left={<TextInput.Icon size={18} icon={() => icon} />}
      />
      {error && <Text style={{ color: "red" }}>{error}</Text>}
    </View>
  );
}
