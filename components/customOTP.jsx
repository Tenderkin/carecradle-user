import { Platform, TextInput, View } from "react-native";

const OTPinput = ({ codes, refs, errorMessages, onChangeCode }) => {
  return (
    <View className="flex w-full flex-row justify-center mt-3">
      {codes.map((code, index) => (
        <TextInput
          key={index}
          autoComplete="one-time-code"
          enterKeyHint="next"
          keyboardType="numeric"
          className={`text-[16px] ${
            Platform.OS === "ios" ? "font-GeistRegular" : "font-GeistRegular"
          } h-[55] w-[55] rounded-lg bg-[#f2f2f2] m-2 px-2 py-1 text-center border-[#e0e0e0] border focus:border-[#0A80FB] ${
            errorMessages !== undefined
              ? "border border-[#ef4444] text-[#ef4444]"
              : "text-[#000]"
          }`}
          inputMode="numeric"
          onChangeText={(text) => onChangeCode(text, index)}
          value={code}
          maxLength={1} // Max length of each code input is 1 digit
          ref={refs[index]}
          onKeyPress={({ nativeEvent: { key } }) => {
            if (key === "Backspace" && index > 0) {
              // Handle backspace, focus previous input
              const prevRef = refs[index - 1];
              if (prevRef && prevRef.current) {
                onChangeCode("", index - 1);
                prevRef.current.focus();
              }
            }
          }}
        />
      ))}
    </View>
  );
};

export default OTPinput;
