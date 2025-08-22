import { FontAwesome5 } from "@expo/vector-icons";
import { useState } from "react";
import {
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RadioButton } from "react-native-paper";
import StarIcon from "../../assets/svgs/starIcon";
import Custombutton from "../custombutton";

export default function NurseReviewModal({ isModalVisible, onclose }) {
  const [rating, setRating] = useState(2);
  const options = [
    "User behavior was good.",
    "Language beerier.",
    "Not following instructions.",
    "Bad behavior",
    "Other (please specify)",
  ];
  const others = [
    "Very caring",
    "Seemed distracted",
    "Highly professional",
    "Friendly and kind",
    "Gentle and patient",
    "Didn’t follow instructions",
  ];
  const [reason, setReason] = useState("");
  const [otherReason, setOtherReason] = useState("");
  return (
    <Modal
      visible={!isModalVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={onclose}
    >
      <View
        className="flex-1 justify-center items-center"
        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      >
        <View
          className="bg-white mx-4 p-6 rounded-md "
          style={{
            width: "95%",
          }}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            <View>
              <View className="flex flex-row justify-between items-start">
                <View className="flex flex-row items-center gap-x-4 ">
                  <FontAwesome5 name="user-circle" size={24} color="black" />
                  <View>
                    <Text className="text-[15px] font-interMedium">
                      Nurse Name
                    </Text>
                    <View className="flex flex-row items-center px-1 py-3 gap-x-2">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <TouchableOpacity
                          key={index}
                          onPress={() => setRating(index)}
                        >
                          <StarIcon
                            color={index <= rating ? "#5F47FF" : "#D1D1D1"}
                          />
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                </View>
                <View>
                  <Text className="text-[#4F4F4F]">Check Out OTP :</Text>
                  <Text
                    className="text-[#4225AE] font-semibold "
                    style={{
                      fontSize: 30,
                    }}
                  >
                    1 2 3 4
                  </Text>
                </View>
              </View>
              <View className="p-3 m-3 ">
                {options.map((item, index) => {
                  return (
                    <TouchableOpacity
                      onPress={() => setReason(item)}
                      key={index}
                      className="flex flex-row items-center gap-x-4"
                    >
                      <RadioButton
                        value="first"
                        status={reason === item ? "checked" : "unchecked"}
                        onPress={() => setReason(item)}
                      />
                      <Text>{item}</Text>
                    </TouchableOpacity>
                  );
                })}
                {reason === "Other (please specify)" && (
                  <View className="flex flex-row flex-wrap justify-start items-center gap-x-3 mt-3">
                    {others.map((item, index) => {
                      return (
                        <TouchableOpacity
                          key={index}
                          className={`${otherReason === item ? "bg-primary border-primary" : "bg-[#ECEEFF]"} rounded-full p-3 mb-2`}
                          onPress={() => setOtherReason(item)}
                        >
                          <Text
                            className={`${otherReason === item ? "text-white" : "text-black"}`}
                          >
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
                <View className="my-4">
                  <Text className="text-[15px] font-interMedium">
                    Please Specify Here{" "}
                    {reason === "Other (please specify)" && "*"}
                  </Text>
                  <TextInput
                    className="bg-[#F6F6F6] rounded-lg p-3"
                    style={{ height: 130 }}
                    multiline
                    textAlignVertical="top"
                    placeholder="Type something..."
                  />
                </View>
                <View className="mt-7 w-full self-center">
                  <Custombutton label={"Submit"} />
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
