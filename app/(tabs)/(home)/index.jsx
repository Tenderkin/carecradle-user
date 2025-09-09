import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  router,
  Stack,
  useFocusEffect,
  useLocalSearchParams,
} from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  CopilotProvider,
  CopilotStep,
  useCopilot,
  walkthroughable,
} from "react-native-copilot";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BodyBata1 from "../../../assets/svgs/bd1";
import UpdateSlot1 from "../../../assets/svgs/Frame1";
import VerifiedIcon from "../../../assets/svgs/verified";
import { ActiveSubscriptionCard } from "../../../components/home/activesubscription";
import HomeCarousel from "../../../components/home/banners";
import { FreeTrailCard } from "../../../components/home/freetrailcard";
import { KYCStatus } from "../../../components/home/KYCstatus";
import { JoinYogaSession } from "../../../components/home/yogasession";
import LoadingModal from "../../../components/Modals/initalloadingmodal";
import { YourTodayBokkings } from "../../../components/ui/youtTodayBooking";
import { useAuth } from "../../../context/authContext";
import { useErrModal } from "../../../context/errormodalcontext";
import { useModal } from "../../../context/modalcontext";
import { useDashboardData } from "../../../hooks/Dashboardapi";
const CopilotText = walkthroughable(Text);
function HomeScreen() {
  const { message } = useLocalSearchParams();
  const { showError } = useErrModal();
  const { profileData, notficationCount } = useAuth();
  const insets = useSafeAreaInsets();
  const { ShowGlobalModal } = useModal();

  const { width, height } = Dimensions.get("window");
  const { start, isLastStep } = useCopilot();
  // 👇 Auto start when component mounts
  const [tourShown, setTourShown] = useState(false);
  const [isRefersh, setIsRefresh] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const hasShownModal = useRef(false);
  const {
    KYCStatusdata,
    subscriptionstatus,
    yogasessions,
    videosessions,
    todaybookings,
    remainderdays,
    showLoading,
    RefetchHome,
  } = useDashboardData();

  console.log("subscriptionstatussubscriptionstatus", subscriptionstatus);

  useEffect(() => {
    async function fun() {
      if (isLastStep) {
        await AsyncStorage.setItem("homeonboard", "true");
      }
    }
    fun();
  }, [isLastStep]);

  useEffect(() => {
    async function fun() {
      if (message === "KYC") {
        ShowGlobalModal(
          true, // show modal
          "Your KYC Under Verification ", // title
          "Our Security Person Will be there to verify your kyc.", // description
          () => {}, // event when pressing Yes,
          "Ok",
          false
        );
      }
    }
    fun();
  }, []);
  useFocusEffect(
    useCallback(() => {
      let isActive = true; // optional guard if component unmounts

      async function runWalkthrough() {
        const res = await AsyncStorage.getItem("homeonboard");
        console.log(
          "rrrrrr",
          res,
          isActive,
          subscriptionstatus?.data?.subscriptions.length,
          subscriptionstatus?.data?.subscriptions.length === 0
        );
        if (
          res !== "true" &&
          isActive &&
          subscriptionstatus?.data?.subscriptions.length === 0
        ) {
          setTimeout(async () => {
            console.log("ufff start");
            await start();
            setTourShown(true);
          }, 300);
        }
      }

      runWalkthrough();

      // cleanup (optional)
      return () => {
        isActive = false;
      };
    }, [])
  );

  useEffect(() => {
    if (
      !hasShownModal.current &&
      remainderdays?.data?.subscription?.statusMessage
    ) {
      // ShowGlobalModal(
      //   true,
      //   "Subscription Reminder",
      //   `${remainderdays?.data?.subscription?.statusMessage}`,
      //   () => {},
      //   "Subscribe",
      //   false
      // );

      hasShownModal.current = true;
    }
  }, [remainderdays]);

  console.log("notficationCount", notficationCount);
  return (
    <ScrollView
      className="bg-[#f8f8ff] flex-1"
      contentContainerStyle={{ paddingBottom: 100 }}
      refreshControl={
        <RefreshControl refreshing={isRefersh} onRefresh={RefetchHome} />
      }
    >
      <LoadingModal setShowReminderModal={setShowReminderModal} />
      <Stack.Screen
        options={{
          header: () => {
            return (
              <View
                style={{ paddingTop: insets.top + 15 }}
                className="flex px-6 bg-[#f8f8ff] flex-row justify-between items-center pb-3"
              >
                <View className="flex flex-row items-center gap-x-2">
                  <View className="bg-primary p-2 rounded-full">
                    <FontAwesome5 name="user-alt" size={20} color="white" />
                  </View>
                  <View className="flex flex-row items-center">
                    <Text className="font-interMedium text-[16px]">
                      {profileData?.profile?.fullName || ""}
                    </Text>
                    {KYCStatusdata?.data?.message ===
                      "Your KYC Is Verified" && <VerifiedIcon />}
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    router.navigate("/notifications");
                  }}
                  className="relative"
                >
                  <Ionicons
                    name="notifications-sharp"
                    size={24}
                    color="black"
                  />
                  {notficationCount === 0 && (
                    <View
                      className="bg-gray-400  rounded-full absolute -top-2 p-0 right-0"
                      style={{
                        paddingHorizontal: 4,
                        top: 0,
                      }}
                    >
                      <Text className="text-xs">{notficationCount}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            );
          },
        }}
      />
      <View className="flex-1 mt-10">
        <HomeCarousel />

        <View>
          {subscriptionstatus?.data?.subscriptions.length > 0 &&
            subscriptionstatus?.data?.subscriptions
              ?.filter((item) => item?.status !== "Expired") // remove expired
              .map((item, index) =>
                !item?.isTrial ? (
                  <ActiveSubscriptionCard key={index} data={item} />
                ) : (
                  <FreeTrailCard key={index} data={item} />
                )
              )}
        </View>

        {/* <FreeTrailCard /> */}
        {KYCStatusdata?.data?.message !== "Your KYC Is Verified" && (
          <KYCStatus />
        )}
        <View className="flex flex-row items-center justify-between px-10 mb-6 relative">
          <CopilotStep text="Register your baby data" order={1} name="hello">
            <CopilotText style={{ fontSize: 18, marginBottom: 20 }}>
              <TouchableOpacity
                className="flex-1 shadow-lg  self-center"
                onPress={() => {
                  if (profileData?.babiesCount === 0) {
                    router.navigate("/editbabydata");
                  } else {
                    router.navigate({
                      pathname: "/usermasterdata",
                      params: { coimgFrom: "Home" },
                    });
                  }
                }}
              >
                <BodyBata1 />
              </TouchableOpacity>
            </CopilotText>
          </CopilotStep>
          <CopilotStep text="Book your slot from here." order={2} name="second">
            <CopilotText style={{ fontSize: 18, marginBottom: 20 }}>
              <TouchableOpacity
                className="flex-1 shadow-lg"
                onPress={() => router.navigate("/usermasterdata")}
              >
                <UpdateSlot1 />
              </TouchableOpacity>
            </CopilotText>
          </CopilotStep>
          <CopilotStep text="Book your slot from here." order={3} name="last">
            <CopilotText
              style={{
                fontSize: 18,
                marginBottom: 20,
                position: "absolute",
                top: height - 500,
                left: width / 2,
              }}
            >
              <View></View>
            </CopilotText>
          </CopilotStep>
        </View>
        {yogasessions?.data?.sessions.length > 0 &&
          yogasessions?.data?.sessions.map((item, index) => {
            return <JoinYogaSession key={index} data={item} />;
          })}
        {videosessions?.data?.consultations.length > 0 &&
          videosessions?.data?.consultations.map((item, index) => {
            return <JoinYogaSession key={index} data={item} videocall={true} />;
          })}

        {todaybookings?.data?.data?.length > 0 && (
          <YourTodayBokkings data={todaybookings?.data?.data} />
        )}
      </View>
      {/* <NurseReviewModal /> */}
    </ScrollView>
  );
}
export default function App() {
  return (
    <CopilotProvider
      overlay="svg" // ✅ Customize tooltip
      tooltipStyle={{
        // backgroundColor: "#5F47FF", // tooltip background
        borderRadius: 12,
        padding: 12,
      }}
      labels={{
        finish: "Done 🎉", // finish button text
        next: "Next", // next button text
        previous: " Back", // previous button text
        skip: "Skip", // skip button text
      }}
      stepNumberComponent={({ currentStepNumber, currentStep }) => (
        <Text style={{ color: "white", fontWeight: "bold" }}>
          {/* {currentStepNumber}/{currentStep?.order} */}
        </Text>
      )}
    >
      <HomeScreen />
    </CopilotProvider>
  );
}
