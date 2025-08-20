import { Text, TextInput, View } from "react-native";

export default function CustomTextInput({
  label,
  placeholder = "Enter",
  value,
  onChangeText,
  multiline = false,
  imp=true
}) {
  return (
    <View className="m-3">
      {label && <Text className="font-medium text-[14px]">{label} {imp &&"*"}</Text>}
      <View className="bg-white p-3 mt-2 rounded-lg">
        <TextInput
          multiline={multiline}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          style={{
            textAlignVertical: multiline ? "top" : "center",
            minHeight: multiline ? 120 : 40, // set height for multiline
          }}
        />
      </View>
    </View>
  );
}
