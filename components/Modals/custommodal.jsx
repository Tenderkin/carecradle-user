import {
  ActivityIndicator,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CustomModal({
  isModalVisible = true,
  onclose,
  title = "title",
  description = "desc",
  onpress,
  buttonName,
  isTwoButtons,
  secondbuttonaction,
  isLoading = false,
  note
}) {
  return (
    <Modal
      visible={isModalVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={onclose}
    >
      <View
        className="flex-1 justify-center items-center"
        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      >
        <Pressable
          style={{
            flex: 1,
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        // onPress={onclose}
        >
          <View
            className="bg-white mx-4 p-6 rounded-md "
            style={{
              width: "95%",
            }}
            onStartShouldSetResponder={() => true} // <-- prevent clicks inside from closing
          >
            <Text className="text-[16px] font-nunitoMedium text-center mb-2">
              {title}
            </Text>
            {description && (
              <Text className="text-[#5D5D5D] text-center font-nunitoRegular">
                {description}
              </Text>
            )}
            {
              note &&
              <View className="flex flex-row items-center mt-2">
                <Text className="font-nunitoMedium text-[14px]">
                  Note :{" "}
                </Text>
                <Text className="font-nunitoRegular text-[#5D5D5D]">
                  {note}
                </Text>
              </View>
            }
            {!isTwoButtons ? (
              <TouchableOpacity
                onPress={() => {
                  if (onpress) {
                    console.log("modal prerser");
                    onpress();
                    onclose();
                  }
                }}
                className="bg-primary py-3 mt-5 rounded-lg px-20"
              >
                <Text className="text-white font-nunitoMedium text-center text-[16px]">
                  {buttonName}
                </Text>
              </TouchableOpacity>
            ) : (
              <View className="flex-row justify-center gap-x-4 mt-5">
                <TouchableOpacity
                  onPress={() => onclose()}
                  style={{ borderColor: "#5F47FF", borderWidth: 1 }}
                  className=" py-3  rounded-lg px-20"
                >
                  <Text className="text-black font-nunitoMedium text-[16px]">
                    No
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    secondbuttonaction();
                    onclose();
                  }}
                  className="bg-primary py-3  rounded-lg px-20"
                >
                  {isLoading ? (
                    <View className="self-center">
                      <ActivityIndicator color={"white"} />
                    </View>
                  ) : (
                    <Text className="text-white font-nunitoMedium  text-[16px]">
                      Yes
                    </Text>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Pressable>
      </View>
    </Modal>
  );
}
