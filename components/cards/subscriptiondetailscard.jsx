import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import BabyIcon from "../../assets/svgs/baby";
import { useModal } from "../../context/modalcontext";
import Custombutton from "../custombutton";

function isSubscriptionStarted(dateString) {
  const inputDate = new Date(dateString);
  const today = new Date();

  inputDate.setHours(0, 0, 0, 0); // normalize input date
  today.setHours(0, 0, 0, 0); // normalize today

  return inputDate <= today;
}
function formatDate(isoString) {
  const date = new Date(isoString);

  const options = { month: "long", day: "numeric", year: "numeric" };
  const formatted = date.toLocaleDateString("en-US", options);

  // Add ordinal suffix (st, nd, rd, th)
  const day = date.getDate();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
          ? "rd"
          : "th";

  const parts = formatted.split(" ");
  // parts = ["October", "4,", "2025"] → adjust
  return `${parts[0]} ${day}${suffix}, ${parts[2]}`;
}
export default function Subscriptiondetailscard({ previous = false, data }) {
  console.log("service details", data);
  const { ShowGlobalModal } = useModal();
  return (
    <View
      className="bg-white  p-4 rounded-lg relative mb-10"
      style={{
        marginHorizontal: 20,
        elevation: 10,
      }}
    >
      <View className="flex flex-row flex-wrap justify-between items-start pt-5">
        <View>
          <Text className="text-black text-[16px] font-nunitoBold">
            {data?.carePackage} Service
          </Text>
          <Text className="text-[14px] my-2 font-nunitoMedium">
            {data?.hours} Hours daily care
          </Text>
          <Text className="text-[14px] font-nunitoRegular">
            {data?.isTrial ? "Free Trail" : `₹${data?.price} (Total Amount)`}
          </Text>
          {!previous && (
            <View className="flex flex-row items-center gap-x-2 mt-2">
              <Text className="font-nunitoSemiBold">Start Date:</Text>
              <Text className="text-[13px] font-nunitoMedium">
                {formatDate(data?.startDate)}
              </Text>
            </View>
          )}
          {!previous && (
            <View className="mt-2 flex flex-row items-center gap-x-2">
              <Text className="font-nunitoSemiBold">End Date:</Text>
              <Text className="text-[14px] font-nunitoMedium">
                {formatDate(data?.endDate)}
              </Text>
            </View>
          )}
        </View>
        <View
          className={` ${previous ? "bg-gray-500" : "bg-green-400"} px-5 py-3 rounded-full`}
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
      {!data?.isTrial && (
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
              {data?.pauseCount - data?.daysPaused} left
            </Text>
            <Text className="font-nunitoMedium">Until next renewal</Text>
            {data?.pauseRanges?.length > 0 ? (
              <View className="mt-7">
                <Text className="text-[14px] font-nunitoMedium">
                  Pause Days:
                </Text>
                <Text className="text-[11px]">
                  {data.pauseRanges.join(",")}
                </Text>
              </View>
            ) : (
              <Text className="mt-12 font-nunitoMedium">No Pause dates</Text>
            )}
          </View>
        </View>
      )}

      {!previous &&
        data?.isTrial === false &&
        isSubscriptionStarted(data?.startDate) && (
          <View className="flex w-full flex-row items-center gap-x-3 justify-center mt-4">
            <TouchableOpacity
              className={`border border-[#5F47FF] rounded-lg p-3 w-1/2  ${data?.pauseButton ? "" : "opacity-50"}`}
              disabled={!data?.pauseButton}
              onPress={() => {
                if (!data?.isNurseAssigned) {
                  ShowGlobalModal(
                    true,
                    "Nurse Not Assigned", // title
                    "No nurse has been assigned yet for this visit.", // description
                    () => { },
                    "Ok",
                    false
                  );
                  return;
                }
                ShowGlobalModal(
                  true, // show modal
                  "Would you like to pause your care journey?", // title
                  "We know motherhood can feel overwhelming. Pausing means taking a step back from the gentle guidance and support we’ve been sharing with you.", // description
                  null, // event when pressing Yes,
                  "Continue",
                  true,
                  () => {
                    router.navigate({
                      pathname: "/pausesubscription",
                      params: {
                        id: data?.subscriptionId,
                        babyId: data?.babyId,
                        endDate: data?.endDate,
                        pauseCount: data?.pauseCount,
                      },
                    });
                  }
                );
              }}
            >
              <Text className="text-[#5F47FF] text-center font-nunitoRegular">
                Pause Service
              </Text>
            </TouchableOpacity>
            <Custombutton
              label={"Video Consultation"}
              // onPress={handleSubmit}
              onPress={() => {
                if (data?.videoConsultationAllowed === 0) {
                  ShowGlobalModal(
                    true,
                    "Video Consultation Isn’t Included in Your Plan",
                    "We want to support you better! Video consultations are available on higher plans. Upgrade your subscription to unlock this feature.",
                    () => { },
                    "Ok",
                    false,

                  );
                  return;
                }
                if (data?.videoConsultationAllowed === data?.videoConsultationsUsed) {
                  ShowGlobalModal(
                    true,
                    "You've Used All Your Video Consultations",
                    "",
                    () => { },
                    "Ok",
                    false,

                  );
                  return;
                }
                router.navigate({
                  pathname: "/videoconsultation",
                  params: {
                    subscriptionId: data?.subscriptionId,
                    babyId: data?.babyId,
                    endDate: data?.endDate,
                    carePackageId: data?.carePackageId,
                  },
                })
              }}
              buttonstyles={"w-1/2"}
              textstyle={"text-white"}
            />
          </View>
        )}
      {previous && (
        <Text
          className={`text-[#252525] font-nunitoSemiBold ${data?.isTrial && "mt-7"}`}
        >
          End Date: {formatDate(data?.endDate)}
        </Text>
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
