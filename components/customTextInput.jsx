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
  numberofline = { numberofline },
}) {
  return (
    <View style={{ marginVertical: 8 }} className="px-4">
      <Text className="font-nunitoMedium text-[14px] mb-2">
        {lableName} {important && "*"}
      </Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        theme={{
          colors: {
            background: "#F6F6F6",
            text: "black",
            placeholder: "black",
          }, // ✅ correct way
        }}
        textColor="black"
        activeOutlineColor="#5F47FF"
        style={{
          borderWidth: 0,
          color: "black",
          minHeight: 50, // 👈 ensures it starts small
          maxHeight: 150,
        }}
        onChangeText={onChangeText}
        mode="outlined"
        disabled={disabled}
        maxLength={maxLength}
        multiline={multiline}
        numberofline={numberofline}
        keyboardType={keyboardType}
        left={<TextInput.Icon size={18} icon={() => icon} />}
      />
      {error && <Text style={{ color: "red" }}>{error}</Text>}
    </View>
  );
}
