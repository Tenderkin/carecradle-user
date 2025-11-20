import {
  Entypo,
  FontAwesome,
  FontAwesome5,
  Ionicons,
} from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar } from "react-native-calendars";
import CustomHeader from "../../components/customHeader";
import Custombutton from "../../components/custombutton";
import { useErrModal } from "../../context/errormodalcontext";
import { useModal } from "../../context/modalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { PauseSubscriptionApi } from "../../services/calls";

export default function Pausesubscription() {
  const { id, endDate, pauseCount } = useLocalSearchParams();
  const { showError } = useErrModal();
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [alldates, setAlldates] = useState([]);
  const [reason, setreason] = useState("");
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 2);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];
  const StopDate = new Date(endDate);
  StopDate.setDate(StopDate.getDate());
  const StopDateStr = StopDate.toISOString().split("T")[0];

  const { ShowGlobalModal } = useModal();
  const onDateSelect = (day) => {
    setSelectedDate(day.dateString);
    setIsCalendarVisible(false);
  };

  const openCalendar = () => {
    setIsCalendarVisible(true);
  };

  const closeCalendar = () => {
    setIsCalendarVisible(false);
  };
  const formatDate = (dateString) => {
    if (!dateString) return "Select Date";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const PauseSubcriptionMutation = useCustomMutation(PauseSubscriptionApi, [
    "subscriptionstatus",
    "pauseddays",
  ]);
  useMutationEffect({
    isSuccess: PauseSubcriptionMutation.isSuccess,
    isError: PauseSubcriptionMutation.isError,
    onSuccess: async () => {
      const successData = PauseSubcriptionMutation;
      console.log(
        "success ",
        successData?.data?.data?.orderId,
        successData?.data?.data?.key_id
      );
      const statusCode = PauseSubcriptionMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("sdfdfddf");
        ShowGlobalModal(
          true, // show modal
          "Your Pause Request Has Been Received", // title
          "Take this time to rest and breathe, mama. We’ll be here, ready to care for you and your little one when you’re ready to continue.", // description
          () => router.back(), // event when pressing Yes,
          "OK",
          false,
          () => {
            router.back();
          }
        );
      }
    },
    onError: () => {
      const errorMsg =
        PauseSubcriptionMutation.error?.response?.data?.message ||
        "Internal server error";
      showError(errorMsg);
      // console.log(errorMsg);
      //   setApiErr(errorMsg);
    },
  });

  console.log("alldates", alldates);
  return (
    <View className="flex-1 bg-background">
      <CustomHeader title="Pause Service" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <ScrollView
          contentContainerStyle={{ paddingBottom: 10 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="m-3 p-2">
            <Text className="font-nunitoMedium">
              {/* {ContentData.pauseSubscription} */}
              You can pause your service for up-to {pauseCount} days. These days
              will be added to your Service end date.
            </Text>
            <Text className="font-nunitoMedium text-[15px] my-3">
              Select upto {pauseCount} dates
            </Text>
            <View className="flex flex-row items-center justify-between gap-x-4">
              <TouchableOpacity
                onPress={openCalendar}
                className="border-[1px]  border-[#5D5D5D] p-3 px-4 rounded-xl flex-1 flex-row items-center justify-between"
              >
                <Text>{formatDate(selectedDate) || "dd - mm - yyyy"} </Text>
                <FontAwesome5 name="calendar-day" size={24} color="#5F47FF" />
              </TouchableOpacity>
              <TouchableOpacity
                className="bg-primary p-3 rounded-lg px-10"
                onPress={() => {
                  if (!selectedDate) {
                    return;
                  }
                  if (alldates.includes(selectedDate)) {
                    showError("You already selected this date");
                    setSelectedDate("");
                    return;
                  }
                  if (alldates.length === 0) {
                    setSelectedDate("");
                    setAlldates([selectedDate]);
                  } else if (alldates.length === Number(pauseCount)) {
                    showError(`You can select up to ${pauseCount} dates only`);
                    return;
                  } else {
                    setAlldates((prev) => [
                      ...new Set([...prev, selectedDate]),
                    ]);

                    setSelectedDate("");
                  }
                }}
              >
                <Text className="text-white font-nunitoMedium">Add</Text>
              </TouchableOpacity>
            </View>
            <View className="mt-5">
              {alldates.length > 0 &&
                alldates.map((item, index) => {
                  return (
                    <View
                      key={index}
                      className="bg-[#ECEEFF] p-3 px-10 flex flex-row justify-between items-center mb-1"
                    >
                      <Text>
                        {item.split("-").reverse().join("-")}
                      </Text>

                      <TouchableOpacity
                        onPress={() => {
                          const res = alldates.filter(
                            (value) => item !== value
                          );
                          setAlldates(res);
                        }}
                      >
                        <Entypo name="cross" size={24} color="black" />
                      </TouchableOpacity>
                    </View>
                  );
                })}
            </View>
            <Text className="font-nunitoMedium text-[15px] my-3">
              Reason for pause *
            </Text>
            <View className="bg-white p-2 mt-2 rounded-lg">
              <TextInput
                multiline={true}
                placeholderTextColor={"gray"}
                placeholder={
                  "Please provide a reason for pausing the service..."
                }
                value={reason}
                // name={name}

                onChangeText={(text) => setreason(text)}
                style={{
                  textAlignVertical: "top",
                  minHeight: 120, // set height for multiline
                }}
              />
            </View>
            <Custombutton
              label={"Submit"}
              buttonstyles={"mt-20"}
              loading={PauseSubcriptionMutation?.isPending}
              onPress={() => {
                const data = {
                  subscriptionId: id,
                  pauseDates: alldates,
                  reason: reason,
                };
                if (reason.length < 3) {
                  showError("Reason should be at least 3 characters");
                  return;
                }
                if (reason.length > 100) {
                  showError("Reason should be less than 100 characters");
                  return;
                }
                PauseSubcriptionMutation.mutate({ id: id, data: data });
              }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={isCalendarVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={closeCalendar}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white m-5 rounded-lg p-4 w-11/12">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold">Select Date of Birth</Text>
              <TouchableOpacity onPress={closeCalendar}>
                <Ionicons name="close" size={24} color="black" />
              </TouchableOpacity>
            </View>

            <Calendar
              onDayPress={onDateSelect}
              markedDates={
                selectedDate
                  ? {
                    [selectedDate]: {
                      selected: true,
                      selectedColor: "#5F47FF",
                      selectedTextColor: "#ffffff",
                    },
                  }
                  : {}
              }
              minDate={tomorrowStr}
              maxDate={StopDateStr}
              // Prevent future dates
              theme={{
                selectedDayBackgroundColor: "#5F47FF",
                selectedDayTextColor: "#ffffff",
                todayTextColor: "#5F47FF",
                dayTextColor: "#2d4150",
                textDisabledColor: "#d9e1e8",
                arrowColor: "#5F47FF",
                monthTextColor: "#2d4150",
                indicatorColor: "#5F47FF",
                textDayFontFamily: "System",
                textMonthFontFamily: "System",
                textDayHeaderFontFamily: "System",
                textDayFontSize: 16,
                textMonthFontSize: 18,
                textDayHeaderFontSize: 13,
              }}
              renderArrow={(direction) => (
                <FontAwesome
                  name={direction === "left" ? "chevron-left" : "chevron-right"}
                  size={18}
                  color="#0033cc"
                />
              )}
            />

            <View className="flex-row justify-end mt-4 gap-x-3">
              <TouchableOpacity
                onPress={closeCalendar}
                className="px-4 py-2 rounded-lg bg-gray-200"
              >
                <Text className="text-gray-700">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
