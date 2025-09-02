import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { router, Stack, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  Dimensions,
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
  const { showError } = useErrModal();
  const { profileData } = useAuth();
  const insets = useSafeAreaInsets();
  const { ShowGlobalModal } = useModal();
  const { width } = Dimensions.get("window");
  const { start, isLastStep } = useCopilot();
  console.log("isLastStep", isLastStep);
  // 👇 Auto start when component mounts
  const [tourShown, setTourShown] = useState(false);
  const [isRefersh, setIsRefresh] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let timer;

    if (isLoading) {
      // auto-hide after 15 seconds
      timer = setTimeout(() => {
        setIsLoading(false);
      }, 50000);
    }

    return () => clearTimeout(timer);
  }, [isLoading]);

  useFocusEffect(
    useCallback(() => {
      async function StartWalkThroght() {
        setTimeout(async () => {
          console.log("ufff start");
          // await start();
          setTourShown(true);
        }, 300);
      }
      StartWalkThroght();
    }, [tourShown])
  );

  const {
    KYCStatusdata,
    subscriptionstatus,
    yogasessions,
    todaybookings,
    remainderdays,
    showLoading,
  } = useDashboardData();

  useEffect(() => {
    if (remainderdays?.data?.subscription && !isLoading) {
      ShowGlobalModal(
        true,
        "Subscription Reminder",
        `${remainderdays?.data?.subscription?.statusMessage}`,
        () => {},
        "Subscribe",
        false
      );
    }
  }, []);

  return (
    <ScrollView
      className="bg-[#f8f8ff] flex-1"
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      {isLoading && <LoadingModal loadingModalVisible={isLoading} />}
      <Stack.Screen
        options={{
          header: () => {
            return (
              <View
                style={{ paddingTop: insets.top + 15 }}
                className="flex px-6 bg-[#f8f8ff] flex-row justify-between items-center"
              >
                <View className="flex flex-row items-center gap-x-2">
                  <View className="bg-primary p-2 rounded-full">
                    <FontAwesome5 name="user-alt" size={20} color="white" />
                  </View>
                  <Text className="font-interMedium text-[16px]">
                    {profileData?.profile?.fullName || ""}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    ShowGlobalModal(
                      true, // show modal
                      "notify", // title
                      "notified", // description
                      () => router.push("/paymentsuccess"), // event when pressing Yes,
                      "Continue",
                      true,
                      () => router.push("/paymentfailed")
                    );
                  }}
                >
                  <Ionicons
                    name="notifications-sharp"
                    size={24}
                    color="black"
                  />
                </TouchableOpacity>
              </View>
            );
          },
        }}
      />
      <View className="flex-1 mt-10">
        <HomeCarousel />
        <CopilotStep text="Active Subscriptions" order={3} name="third">
          <CopilotText
            style={{ fontSize: 18, marginBottom: 20, alignSelf: "center" }}
          >
            <View>
              {subscriptionstatus?.data?.subscriptions.length > 0 &&
                subscriptionstatus?.data?.subscriptions.map((item, index) => {
                  return !item?.isTrial ? (
                    <ActiveSubscriptionCard key={index} data={item} />
                  ) : (
                    <FreeTrailCard key={index} data={item} />
                  );
                })}
            </View>
          </CopilotText>
        </CopilotStep>
        {/* <FreeTrailCard /> */}
        {KYCStatusdata?.data?.message !== "Your KYC Is Verified" && (
          <KYCStatus />
        )}
        <View className="flex flex-row items-center justify-between px-10 mb-6 relative">
          <CopilotStep text="Register your baby data" order={1} name="hello">
            <CopilotText style={{ fontSize: 18, marginBottom: 20 }}>
              <TouchableOpacity
                className="flex-1 shadow-lg  self-center"
                onPress={() =>
                  router.push({
                    pathname: "/usermasterdata",
                    params: { coimgFrom: "Home" },
                  })
                }
              >
                <BodyBata1 />
              </TouchableOpacity>
            </CopilotText>
          </CopilotStep>
          <CopilotStep text="Book your slot from here." order={2} name="second">
            <CopilotText style={{ fontSize: 18, marginBottom: 20 }}>
              <TouchableOpacity
                className="flex-1 shadow-lg"
                onPress={() => router.push("/usermasterdata")}
              >
                <UpdateSlot1 />
              </TouchableOpacity>
            </CopilotText>
          </CopilotStep>
          <CopilotStep text="Book your slot from here." order={4} name="last">
            <CopilotText
              style={{
                fontSize: 18,
                marginBottom: 20,
                position: "absolute",
                bottom: -120,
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
