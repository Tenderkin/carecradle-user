import { FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";
import { Dropdown } from "react-native-element-dropdown";
import CustomHeader from "../../components/customHeader";
import CustomButton from "../../components/custombutton";
import { useErrModal } from "../../context/errormodalcontext";
import { useModal } from "../../context/modalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import {
  EnrollVideoApi,
  TypeOfConsulationsApi,
  VideoCallSlotsApi,
} from "../../services/calls";
import { AxiosServices } from "../../services/mainApicall";

const formatTime = (time) => {
  if (!time) return "";
  const [hours, minutes] = time.split(":").map(Number);
  const h = hours % 12 || 12; // convert to 12-hour
  const ampm = hours >= 12 ? "PM" : "AM";
  return `${h}:${minutes.toString().padStart(2, "0")} ${ampm}`;
};

export default function Videoconsultation() {
  const { showError } = useErrModal();
  const { babyId, subscriptionId, endDate, carePackageId } =
    useLocalSearchParams();
  const { ShowGlobalModal } = useModal();
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [slotsForDate, setSlotsForDate] = useState([]);
  const [value, setValue] = useState(null);
  const [consulationId, setConsulationId] = useState("");
  const today = new Date().toISOString().split("T")[0];
  const StopDate = new Date(endDate);
  const [allslots,setAllSlots] = useState([])

  // const { data: allslots } = useQuery({
  //   queryKey: ["videoslots"],
  //   queryFn: VideoCallSlotsApi,
  // });
  const { data: TypeOfConsultations } = useQuery({
    queryKey: ["TypeOfConsultations"],
    queryFn: () => TypeOfConsulationsApi(carePackageId),
    enabled: !!carePackageId,
  });

  const GetSlots = useCustomMutation(VideoCallSlotsApi)


  useMutationEffect({
    isSuccess: GetSlots.isSuccess,
    isError: GetSlots.isError,
    onSuccess: async () => {
      const successData = GetSlots;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = GetSlots.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("slots--", GetSlots)
      }
    },
    onError: () => {
      const errorMsg =
        GetSlots.error?.response?.data?.message ||
        "Internal server error";
      // setApiErr(errorMsg);
      showError(errorMsg);
    },
  });

  const EnrollMutation = useCustomMutation(EnrollVideoApi, "videosessions");


  useMutationEffect({
    isSuccess: EnrollMutation.isSuccess,
    isError: EnrollMutation.isError,
    onSuccess: async () => {
      const successData = EnrollMutation;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = EnrollMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        ShowGlobalModal(
          true, // show modal
          "Video Consultation Request Submitted", // title
          "Thank you, Mama. Your video session is scheduled, and we’ll be here to support you every step of the way.", // description
          () => router.back(), // event when pressing Yes,
          "Ok",
          false,
          () => router.navigate("/paymentfailed")
        );
      }
    },
    onError: () => {
      const errorMsg =
        EnrollMutation.error?.response?.data?.message ||
        "Internal server error";
      // setApiErr(errorMsg);
      showError(errorMsg);
    },
  });


  const onDateSelect = async (day) => {
    setSelectedDate(day.dateString);
    setIsCalendarVisible(false);
    console.log(day.dateString, consulationId)

    const formData = new FormData()
    formData.append("date", day.dateString)
    formData.append("specializationId", consulationId)
    // GetSlots.mutate(formData)
    try {
      const res = await AxiosServices.request(
        `/user/video-consultation-slots`,
        "POST",
        formData
      );
      console.log("res",res)
      setAllSlots(res?.data[0]?.timeSlots||[])
    } catch (error) {
      const err = error?.response?.data?.message
      showError(err || "Internal Server Error")

    }

   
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

  const handleApi=async(id)=>{
     const formData = new FormData()
    formData.append("date", selectedDate)
    formData.append("specializationId", id)
    // GetSlots.mutate(formData)
    try {
      const res = await AxiosServices.request(
        `/user/video-consultation-slots`,
        "POST",
        formData
      );
      console.log("res",res)
      setAllSlots(res?.data[0]?.timeSlots||[])
    } catch (error) {
      const err = error?.response?.data?.message
      showError(err || "Internal Server Error")

    }
  }
  console.log("allslots",allslots)
  return (
    <ScrollView className="flex-1 bg-background p-3">
      <CustomHeader title={"Scheduled Video Consultation"} />
      <View className="p-3 m-3">
        <Text className="font-nunitoMedium text-[18px]">
          Type Of Consultations
        </Text>
        <View className="my-3">
          <Dropdown
            data={
              TypeOfConsultations?.data?.specializations?.map((item) => ({
                label: item.specializationName,
                value: item._id,
              })) || []
            }
            labelField="label"
            valueField="value"
            placeholder="Select Consultation Type"
            search
            maxHeight={300}
            searchPlaceholder="Search..."
            value={value}
            onChange={(item) => {
              console.log("090", item);
              setValue(item.value);
              setConsulationId(item.value);
              if(selectedDate)
              {
                 handleApi(item.value)
              }
            }}
            style={{
              borderWidth: 1,
              borderColor: "#000",
              borderRadius: 8,
              padding: 10,
            }}
            placeholderStyle={{ color: "#888", fontFamily: "nunitoRegular" }}
            selectedTextStyle={{ color: "#000", fontFamily: "nunitoRegular" }}
          />
        </View>
        <Text className="font-nunitoMedium text-[18px]">Select Date</Text>
        <TouchableOpacity
          onPress={openCalendar}
          className="flex flex-row justify-between items-center p-3 border-gray-700 border-[1px] my-3 rounded-lg"
        >
          <Text className="font-nunitoRegular">
            {" "}
            {formatDate(selectedDate)}
          </Text>
          <FontAwesome5 name="calendar-day" size={22} color="#5F47FF" />
        </TouchableOpacity>
        <Text className="text-[#454545] text-sm font-nunitoSemiBold">
          * Video Consultation will be for 45 min.
        </Text>
        <Text className="font-nunitoMedium text-[18px] mt-7">Select Time</Text>
        <View className="flex-1 flex-row flex-wrap justify-start items-center gap-x-2 p-3 ">
          {allslots.length > 0 ? (
            allslots
              .map((item, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    className={`${selectedTime === item?.
                      startTime

                      ? "bg-[#DDE0FF] border-[1px] border-primary" : "bg-white"} rounded-lg px-6 mb-2 py-3`}
                    onPress={() => setSelectedTime(item?.
                      startTime

                    )}
                  >
                    <Text
                      className={`${selectedTime === item?.
                        startTime

                        ? "text-primary" : "text-black"}`}
                    >
                      {formatTime(item?.
                        startTime

                      )}
                    </Text>
                  </TouchableOpacity>
                );
              })
          ) : (
            <View className="bg-white rounded-lg p-3  w-full px-5">
              <Text className="text-center text-[15px] font-nunitoMedium">
                {!selectedDate
                  ? "Select type of consultation and date to get slots"
                  : "No Slots available on this date"}
              </Text>
            </View>
          )}
        </View>
      </View>
      <CustomButton
        label={"Request Consultation"}
        buttonstyles={"mx-5"}
        loading={EnrollMutation.isPending}
        onPress={() => {
          if (!consulationId) {
            showError("Please Select Type of Consultation");
          } else if (!selectedDate) {
            showError("Please select date");
            return;
          } else if (!selectedTime) {
            showError("Please select time slot");
            return;
          } else {
            const data = {
              subscriptionId: subscriptionId,
              babyId: babyId,
              date: selectedDate,
              time: selectedTime,
              specializationId: consulationId,
            };

            console.log(data);
            EnrollMutation.mutate(data);
            console.log(data);
          }
        }}
      />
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
              minDate={today}
              maxDate={StopDate.toISOString().split("T")[0]}
              // maxDate={today} // Prevent future dates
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
    </ScrollView>
  );
}
