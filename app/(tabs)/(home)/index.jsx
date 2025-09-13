import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  TourGuideProvider,
  TourGuideZone,
  useTourGuideController,
} from "rn-tourguide";
import BodyBata1 from "../../../assets/svgs/bd1";
import VerifiedIcon from "../../../assets/svgs/verified";
import Homesectioncard from "../../../components/cards/homesectioncard";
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

function HomeScreen() {
  const { message, ShowReminderModal } = useLocalSearchParams();
  const { showError } = useErrModal();
  const { profileData, notficationCount } = useAuth();
  const insets = useSafeAreaInsets();
  const { ShowGlobalModal } = useModal();

  const { width, height } = Dimensions.get("window");
  const { start, stop, eventEmitter } = useTourGuideController();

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

  // Start tour after modal
  const startTourCallback = useCallback(() => {
    console.log("Starting tour via callback...");
    setTourShown(true);
    setTimeout(() => {
      start();
    }, 500);
  }, [start]);

  const showKYCModal = useCallback(() => {
    ShowGlobalModal(
      true,
      "Your KYC Under Verification",
      "Our Security Person Will be there to verify your kyc.",
      startTourCallback,
      "Ok",
      false
    );
  }, [startTourCallback]);

  useEffect(() => {
    if (message === "KYC") {
      console.log("KYC detected - using callback approach");
      const timer = setTimeout(() => {
        showKYCModal();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  // Subscription reminder modal
  useEffect(() => {
    if (
      !hasShownModal.current &&
      remainderdays?.data?.subscription?.statusMessage &&
      ShowReminderModal === "true"
    ) {
      ShowGlobalModal(
        true,
        "Subscription Reminder",
        `${remainderdays?.data?.subscription?.statusMessage}`,
        () => {},
        "Subscribe",
        false
      );
      hasShownModal.current = true;
    }
  }, [remainderdays]);

  const manualStartTour = () => {
    ShowGlobalModal(
      true,
      "Your KYC Under Verification ",
      "Our Security Person Will be there to verify your kyc.",
      () => {
        setTourShown(true);
        setTimeout(() => {
          start();
        }, 2000);
      },
      "Ok",
      false
    );
  };

  return (
    <ScrollView
      className="bg-[#f8f8ff] flex-1"
      contentContainerStyle={{ paddingBottom: 100 }}
      refreshControl={
        <RefreshControl refreshing={isRefersh} onRefresh={RefetchHome} />
      }
    >
      <LoadingModal setShowReminderModal={setShowReminderModal} />

      {/* Header */}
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
                    <Text className="font-nunitoMedium text-[16px]">
                      {profileData?.profile?.fullName || ""}
                    </Text>
                    {KYCStatusdata?.data?.message ===
                      "Your KYC is Verified" && <VerifiedIcon />}
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => router.navigate("/notifications")}
                  className="relative"
                >
                  <Ionicons
                    name="notifications-sharp"
                    size={24}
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
                      <Text className="text-xs">{notficationCount}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            );
          },
        }}
      />

      {/* Content */}
      <View className="flex-1 mt-10">
        <HomeCarousel />

        {/* Subscriptions */}
        <View>
          {subscriptionstatus?.data?.subscriptions.length > 0 &&
            subscriptionstatus?.data?.subscriptions
              ?.filter((item) => item?.status !== "Expired")
              .map((item, index) =>
                !item?.isTrial ? (
                  <ActiveSubscriptionCard key={index} data={item} />
                ) : (
                  <FreeTrailCard key={index} data={item} />
                )
              )}
        </View>

        {KYCStatusdata?.data?.message !== "Your KYC is Verified" && (
          <KYCStatus />
        )}

        {/* Tour Zones */}
        <View
          className="flex flex-row items-center justify-center gap-x-4 mb-6 relative"
          style={{ justifyContent: "center" }}
        >
          <TouchableOpacity
            className="flex-1 shadow-lg self-center"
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
            {/* <TourGuideZone
              zone={1}
              text="Register your baby data"
              borderRadius={3}
            >
            </TourGuideZone> */}
            <BodyBata1 />
          </TouchableOpacity>

          <TourGuideZone zone={2} text="Book your slot from here.">
            <TouchableOpacity
              className="flex-1 shadow-lg"
              onPress={() => {
                if (subscriptionstatus?.data?.subscriptions.length > 0) {
                  router.navigate("/usermasterdata");
                } else {
                  router.replace("/(subscription)");
                }
              }}
            >
              <Homesectioncard
                title={
                  subscriptionstatus?.data?.subscriptions.length > 0
                    ? "Update Slot"
                    : "Subscriptions"
                }
                subtitle={
                  subscriptionstatus?.data?.subscriptions.length > 0
                    ? "Care Packages"
                    : "Take subscription"
                }
              />
            </TouchableOpacity>
          </TourGuideZone>
        </View>
        <TourGuideZone zone={3} text="Other feature">
          <View
            style={{ width: 40, height: 40, backgroundColor: "transparent" }}
          />
        </TourGuideZone>

        {/* Yoga Sessions */}
        {yogasessions?.data?.sessions.length > 0 &&
          yogasessions?.data?.sessions.map((item, index) => (
            <JoinYogaSession key={index} data={item} />
          ))}
        {videosessions?.data?.consultations.length > 0 &&
          videosessions?.data?.consultations.map((item, index) => (
            <JoinYogaSession key={index} data={item} videocall />
          ))}

        {todaybookings?.data?.data?.length > 0 && (
          <YourTodayBokkings data={todaybookings?.data?.data} />
        )}
      </View>

      {/* Debug button */}
      <TouchableOpacity
        onPress={manualStartTour}
        style={{
          backgroundColor: "green",
          padding: 10,
          margin: 5,
          borderRadius: 5,
        }}
      >
        <Text style={{ color: "white" }}>Manual Start Tour (Debug)</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default function App() {
  return (
    <TourGuideProvider
      tooltipStyle={{ borderRadius: 12, padding: 12 }}
      androidStatusBarVisible
      preventOutsideInteraction={false}
    >
      <HomeScreen />
    </TourGuideProvider>
  );
}
