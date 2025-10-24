import { FontAwesome5 } from "@expo/vector-icons";
import { useState } from "react";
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
  add = false,
  RightIcon,
  contentStyle,
}) {
  const [inputHeight, setInputHeight] = useState(50);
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
          minHeight: 50,
          maxHeight: 150,
          paddingLeft: add ? 15 : 0,
        }}
        onChangeText={onChangeText}
        contentStyle={contentStyle}
        mode="outlined"
        disabled={disabled}
        maxLength={maxLength}
        multiline={multiline}
        numberofline={numberofline}
        keyboardType={keyboardType}
        right={<TextInput.Icon size={18} icon={() => RightIcon} />}
        left={
          <TextInput.Icon
            size={18}
            style={{ width: add ? 84 : 32, paddingLeft: add ? 30 : 0 }}
            icon={() => (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingLeft: add ? 4 : 0,
                  // minWidth: add ? 55 : undefined, // ensures space for +91
                }}
              >
                {icon}
                {add && (
                  <Text
                    style={{
                      marginLeft: 6,
                      fontSize: 15,
                      fontWeight: "500",
                      color: "black",
                      marginRight: add ? 10 : 0,
                      // borderRightWidth: 1,
                      // paddingRight: 9,
                    }}
                  >
                    +91
                  </Text>
                )}
              </View>
            )}
          />
        }
      />
      {error && <Text style={{ color: "red" }}>{error}</Text>}
    </View>
  );
}
