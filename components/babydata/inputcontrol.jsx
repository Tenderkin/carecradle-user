import { Text, TextInput, View } from "react-native";

export default function CustomTextInput({
  label,
  placeholder = "Enter",
  value,
  onChangeText,
  multiline = false,
  name,
  imp = true,
  err,
  maxLength,
  keyBaordType,
}) {
  return (
    <View className="m-3">
      {label && (
        <Text className="font-nunitoMedium text-[14px]">
          {label} {imp && "*"}
        </Text>
      )}
      <View className="bg-white p-2 mt-2 rounded-lg">
        <TextInput
          multiline={multiline}
          placeholderTextColor={"gray"}
          placeholder={placeholder}
          value={value}
          name={name}
          onChangeText={onChangeText}
          maxLength={maxLength}
          style={{
            fontFamily: "nunitoRegular",
            textAlignVertical: multiline ? "top" : "center",
            minHeight: multiline ? 120 : 40, // set height for multiline
          }}
          keyboardType={keyBaordType ? keyBaordType : "default"}
        />
      </View>
      {err && (
        <Text className="text-red-500 text-[12px] p-1 font-nunitoMedium">
          {err}
        </Text>
      )}
    </View>
  );
}
