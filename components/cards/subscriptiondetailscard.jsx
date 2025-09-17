import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import BabyIcon from "../../assets/svgs/baby";
import Custombutton from "../custombutton";

function isSubscriptionStarted(dateString) {
  const inputDate = new Date(dateString);
  const today = new Date();

  inputDate.setHours(0, 0, 0, 0); // normalize input date
  today.setHours(0, 0, 0, 0); // normalize today

  return inputDate <= today;
}

export default function Subscriptiondetailscard({ previous = false, data }) {
  console.log("susbcription details", data);
  return (
    <View
      className="bg-white  p-4 rounded-lg relative mb-10"
      style={{
        marginHorizontal: 20,
        elevation: 10,
      }}
    >
      <View className="flex flex-row justify-between items-start pt-5">
        <View>
          <Text className="text-black text-[16px] font-nunitoBold">
            Care Plus Subscription
          </Text>
          <Text className="text-[14px] my-2 font-nunitoMedium">
            {data?.hours} Hours daily care
          </Text>
          <Text className="text-[14px] font-nunitoRegular">
            {data?.isTrial ? "Free Trail" : `₹${data?.price}/ Month`}
          </Text>
        </View>
        <View
          className={`${previous ? "bg-gray-500" : "bg-green-400"} px-5 py-3 rounded-full`}
          style={{
            backgroundColor: previous ? "#6b7280" : "#189849",
            borderRadius: 50,
          }}
        >
          <Text
            className="text-center text-white font-nunitoSemiBold
          "
          >
            {previous ? "Completed" : "Active"}
          </Text>
        </View>
      </View>
      <View
        className="flex-row items-stretch gap-x-3 my-5 mx-1"
        style={{ flex: 1 }}
      >
        <View className="bg-[#ECEEFF] p-3 rounded-md px-7 flex-1">
          <Text className="font-nunitoMedium text-[14px]">
            {data?.daysLeft} days
          </Text>
          <Text className="font-nunitoMedium">Until next renewal</Text>
          <Text className="text-[14px] font-nunitoMedium mt-7">
            Remaining Days
          </Text>
          <Text className="text-[11px]"></Text>
        </View>

        <View className="bg-[#ECEEFF] p-3 rounded-md px-7 flex-1">
          <Text className="font-nunitoMedium text-[14px]">
            {data?.daysPaused === 0
              ? 3
              : data?.daysPaused === 1
                ? 2
                : data?.daysPaused === 2
                  ? 1
                  : 0}{" "}
            left
          </Text>
          <Text className="font-nunitoMedium">Until next renewal</Text>
          {data?.pauseRanges?.length > 0 ? (
            <View className="mt-7">
              <Text className="text-[14px] font-nunitoMedium">Pause Days:</Text>
              <Text className="text-[11px]">{data.pauseRanges.join(",")}</Text>
            </View>
          ) : (
            <Text className="mt-12 font-nunitoMedium">No Pause dates</Text>
          )}
        </View>
      </View>

      {!previous &&
        data?.isTrial === false &&
        !isSubscriptionStarted(data?.startDate) && (
          <View className="flex w-full flex-row items-center gap-x-3 justify-center mt-4">
            <TouchableOpacity
              className={`border border-[#5F47FF] rounded-lg p-3 w-1/2  ${data?.pauseButton ? "" : "opacity-50"}`}
              disabled={!data?.pauseButton}
              onPress={() => {
                router.navigate({
                  pathname: "/pausesubscription",
                  params: { id: data?.subscriptionId },
                });
              }}
            >
              <Text className="text-[#5F47FF] text-center font-nunitoRegular">
                Pause Subscription
              </Text>
            </TouchableOpacity>
            <Custombutton
              label={"Video Consultation"}
              // onPress={handleSubmit}
              onPress={() =>
                router.navigate({
                  pathname: "/videoconsultation",
                  params: {
                    subscriptionId: data?.subscriptionId,
                    babyId: data?.babyId,
                  },
                })
              }
              buttonstyles={"w-1/2"}
              textstyle={"text-white"}
            />
          </View>
        )}
      {previous && (
        <Text className="text-[#252525]">Date: June 13th, 2025</Text>
      )}
      {/**baby icon */}
      <View
        className="flex flex-row items-center gap-x-2 bg-[#C2DCFF] absolute -top-3 px-2 py-1"
        style={{
          backgroundColor: "#C2DCFF",
          borderRadius: 50,
        }}
      >
        <BabyIcon />
        <Text className="font-nunitoMedium">{data?.babyName}</Text>
      </View>
    </View>
  );
}
