import { Ionicons } from "@expo/vector-icons";
import { router, Stack, useFocusEffect, useLocalSearchParams, usePathname } from "expo-router";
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
  useCopilot,
  walkthroughable,
} from "react-native-copilot";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import VerifiedIcon from "../../../assets/svgs/verified";
import Homesectioncard from "../../../components/cards/homesectioncard";
import HomeCarousel from "../../../components/home/banners";
import { KYCStatus } from "../../../components/home/KYCstatus";
import { JoinYogaSession } from "../../../components/home/yogasession";
import LoadingModal from "../../../components/Modals/initalloadingmodal";
import { YourTodayBokkings } from "../../../components/ui/youtTodayBooking";
import { useAuth } from "../../../context/authContext";
import { useErrModal } from "../../../context/errormodalcontext";
import { useModal } from "../../../context/modalcontext";
import { useSubContext } from "../../../context/subscriptioncontext";
import SubscriptionList from "../../../helpers/subscriptionlist";
import { useDashboardData } from "../../../hooks/Dashboardapi";
const CopilotText = walkthroughable(Text);
function HomeScreen() {
  const { message, ShowReminderModal, comingFrom } = useLocalSearchParams();
  const { showError } = useErrModal();
  const { profileData, notficationCount } = useAuth();
  const insets = useSafeAreaInsets();
  const { RemovePackageData } = useSubContext();
  const { ShowGlobalModal } = useModal();
  const pathname = usePathname();
  const { width, height } = Dimensions.get("window");
  const isTablet = width >= 768;
  const { start, isLastStep, copilotEvents } = useCopilot();
  // 👇 Auto start when component mounts
  const [tourShown, setTourShown] = useState(false);
  const [isRefersh, setIsRefresh] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const hasShownModal = useRef(false);
  const today = new Date().toISOString().split("T")[0];
  const kycModalShown = useRef(false);

  console.log("pathname", pathname);
  const {
    KYCStatusdata,
    subscriptionstatus,
    yogasessions,
    videosessions,
    todaybookings,
    remainderdays,
    showLoading,
    RefetchHome,
    banners,
    loading
  } = useDashboardData();
  useEffect(() => {
    const daysCount = remainderdays?.data?.daysCount;

    if (
      !hasShownModal.current &&
      typeof daysCount === "number" &&
      daysCount <= 7 &&
      daysCount > 0 &&
      ShowReminderModal === "true" &&
      pathname === "/"
    ) {
      ShowGlobalModal(
        true,
        `Your Service Ends in ${daysCount} Days`,
        `Don’t worry, mama you still have ${daysCount} days of support left. Renew now to keep the care and guidance flowing without pause.`,
        () => { },
        "Ok",
        false
      );

      if (
        !hasShownModal.current &&
        typeof daysCount === "number" &&
        daysCount === 0 &&
        ShowReminderModal === "true" &&
        pathname === "/"
      ) {
        ShowGlobalModal(
          true,
          `Your Service Has Ended`,
          `We’re grateful for the time you spent with us. Your journey of care and guidance doesn’t have to stop here—our gentle nurse support is always ready to bring warmth and comfort whenever you need. Renew now to continue receiving uninterrupted support and reassurance.`,
          () => {
            router.replace("/(subscription)");
          },
          "Upgrade Service",
          false
        );
      }

      hasShownModal.current = true;
    }
  }, [remainderdays]);

  useEffect(() => {
    async function fun() {
      if (message === "KYC") {
        ShowGlobalModal(
          true, // show modal
          "Your KYC Under Verification ", // title
          "Our Security Person Will verify your kyc.", // description
          () => { }, // event when pressing Yes,
          "Ok",
          false
        );
      }
    }
    fun();
  }, []);
  
  useFocusEffect(
    useCallback(() => {
      // Only trigger if coming from payment AND modal hasn't been shown yet
      if (
        !kycModalShown.current &&
        comingFrom === "paymentSuccess" &&
        KYCStatusdata?.data?.message !== "Your KYC is Verified" &&
        KYCStatusdata?.data?.message !== "Your KYC is requested" &&
        message !== "KYC"
      ) {
        kycModalShown.current = true; // mark as shown

        ShowGlobalModal(
          true,
          "KYC Not Verified Yet",
          "To continue using our services securely, please complete your KYC verification. It only takes a few moments and helps us keep your account safe and compliant.",
          () => {
            const subscriptions = subscriptionstatus?.data?.subscriptions || [];

            const minStartDate = subscriptions.length
              ? subscriptions
                .map((sub) => sub.startDate.split("T")[0])
                .sort()[0]
              : null;

            router.navigate({
              pathname: "/kycverification",
              params: { startDate: minStartDate },
            });
          },
          "Go to KYC Verification",
          true,
          () => {
            const subscriptions = subscriptionstatus?.data?.subscriptions || [];

            const minStartDate = subscriptions.length
              ? subscriptions
                .map((sub) => sub.startDate.split("T")[0])
                .sort()[0]
              : null;

            router.navigate({
              pathname: "/kycverification",
              params: { startDate: minStartDate },
            });
          }
        );
      }
    }, [comingFrom, KYCStatusdata?.data])
  );

  console.log("videoss", videosessions);

  return (
    <ScrollView
      className="bg-[#f8f8ff] flex-1"
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={isRefersh} onRefresh={RefetchHome} />
      }
      persistentScrollbar={true}
      keyboardShouldPersistTaps="handled"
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
                  <View className="bg-primary px-3.5 py-2 rounded-full">
                    {/* <FontAwesome5 name="user-alt" size={20} color="white" /> */}
                    <Text className="text-white font-nunitoBold ">
                      {profileData?.profile?.fullName
                        ? profileData.profile.fullName.slice(0, 1).toUpperCase()
                        : ""}
                    </Text>
                  </View>
                  <View className="flex flex-row items-center">
                    <Text className="font-nunitoMedium text-[16px]">
                      {profileData?.profile?.fullName || ""}
                    </Text>
                    {KYCStatusdata?.data?.message ===
                      "Your KYC is Verified" && <VerifiedIcon />}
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
                    size={26}
                    color="black"
                  />
                  {notficationCount > 0 && (
                    <View
                      className="bg-gray-400  rounded-full absolute -top-2 p-0 right-0"
                      style={{
                        paddingHorizontal: 4,
                        top: 0,
                      }}
                    >
                      <Text className="text-xs text-white">
                        {notficationCount}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            );
          },
        }}
      />
      <View className="flex-1 mt-2">
        {banners?.data?.length > 0 && <HomeCarousel banners={banners} />}
        {KYCStatusdata?.data?.message !== "Your KYC is Verified" && (
          <KYCStatus
            onPress={() => {
              const subscriptions =
                subscriptionstatus?.data?.subscriptions || [];

              const minStartDate = subscriptions.length
                ? subscriptions
                  .map((sub) => sub.startDate.split("T")[0]) // get YYYY-MM-DD
                  .sort()[0] // first in sorted order = earliest
                : null;

              router.navigate({
                pathname: "/kycverification",
                params: { startDate: minStartDate },
              });
            }}
            disable={KYCStatusdata?.data?.message === "Your KYC is requested"}
            message={
              KYCStatusdata?.data?.message === "Your KYC is requested"
                ? "Your KYC is under verification "
                : "Your KYC is not verified yet!"
            }
            clickHere={KYCStatusdata?.data?.message !== "Your KYC is requested"}
          />
        )}
        <View>
          {/* {subscriptionstatus?.data?.subscriptions.length > 0 &&
            subscriptionstatus?.data?.subscriptions
              ?.filter((item) => item?.status !== "Expired") // remove expired
              .map((item, index) =>
                !item?.isTrial ? (
                  <ActiveSubscriptionCard key={index} data={item} />
                ) : (
                  <FreeTrailCard key={index} data={item} />
                )
              )} */}
          <SubscriptionList subscriptionstatus={subscriptionstatus} />
        </View>

        {/* <FreeTrailCard /> */}

        <View
          className="flex-1 flex-row justify-center items-center mb-6 px-4 gap-x-5"
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <TouchableOpacity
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
            <Homesectioncard
              title={"Baby Data"}
              subtitle={
                profileData?.babiesCount === 0
                  ? "Register Baby Data"
                  : "View Baby Data"
              }
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              if (subscriptionstatus?.data?.subscriptions.length > 0) {
                // router.navigate("/usermasterdata");
                ShowGlobalModal(
                  true, // show modal
                  "Would you like to change your care time?", // title
                  "Updating your slot may shift your scheduled consultation. Are you sure this time works better for you and your little one?", // description
                  null, // event when pressing Yes,
                  "Continue",
                  true,
                  () => {
                    router.navigate("/usermasterdata");
                  }
                );
              } else {
                router.replace("/(subscription)");
              }
            }}
          >
            <Homesectioncard
              title={
                subscriptionstatus?.data?.subscriptions.length > 0
                  ? "Update Time Slot"
                  : "Services"
              }
              subtitle={
                subscriptionstatus?.data?.subscriptions.length > 0
                  ? "Care Packages"
                  : "Take Service"
              }
            />
          </TouchableOpacity>
        </View>

        {yogasessions?.data?.sessions
          ?.filter((item) => item.date === today)
          .map((item, index) => (
            <JoinYogaSession key={index} data={item} />
          ))}
        {videosessions?.data?.consultations
          ?.filter((item) => item.date === today)
          .map((item, index) => (
            <JoinYogaSession key={index} data={item} videocall={true} />
          ))}

        {todaybookings?.data?.data?.length > 0 && (
          <YourTodayBokkings data={todaybookings?.data?.data} onPress={RefetchHome} loading={loading}/>
        )}
      </View>
    </ScrollView>
  );
}
export default function App() {
  return (
    <CopilotProvider
      overlay="svg" // ✅ Customize tooltip
      tooltipStyle={{
        borderRadius: 12,
        padding: 12,
      }}
      labels={{
        finish: "Done", // finish button text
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
