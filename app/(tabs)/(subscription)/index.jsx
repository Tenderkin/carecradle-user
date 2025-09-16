import { useQuery } from "@tanstack/react-query";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Custombutton from "../../../components/custombutton";
import AllPackagesCarosual from "../../../components/subscription/packagecarsual";
import { useAuth } from "../../../context/authContext";
import { useErrModal } from "../../../context/errormodalcontext";
import { useSubContext } from "../../../context/subscriptioncontext";
import { AllPackagesApi } from "../../../services/calls";

export default function Index() {
  const [selectedPackage, setSelectedPackage] = useState("");
  const { profileData } = useAuth();
  const { showError } = useErrModal();
  const { subscriptionPackage, RemovePackageData } = useSubContext();
  const insets = useSafeAreaInsets();
  const { data, error, isError, refetch, isLoading } = useQuery({
    queryKey: ["allpackages"],
    queryFn: AllPackagesApi,
  });
  console.log("all packages", subscriptionPackage);

  useFocusEffect(
    useCallback(() => {
      RemovePackageData();
    }, [])
  );

  if (error && isError) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-center font-nunitoSemiBold text-lg">
          Something went wrong
        </Text>
        <TouchableOpacity
          className="bg-primary p-3 px-10 rounded-lg my-4"
          onPress={refetch}
        >
          <Text className="font-interMedium text-white">Reload</Text>
        </TouchableOpacity>
      </View>
    );
  }
  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator color={"#5F47FF"} />
        <Text className="font-interMedium text-black">Loading Packages...</Text>
      </View>
    );
  }
  return (
    <ScrollView
      className="flex-1 bg-background"
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled={true}
      contentContainerStyle={{
        paddingBottom: 100,
        paddingTop: insets.top + 15,
      }}
    >
      <Text className="font-semibold text-[20px] text-center my-2 mb-6">
        Our care packages
      </Text>
      <AllPackagesCarosual
        packages={data?.data}
        setSelectedPackage={setSelectedPackage}
        selectedPackage={selectedPackage}
      />
      <Custombutton
        label="Select to continue"
        buttonstyles={`mx-10 mt-7 mb-4 ${selectedPackage ? "bg-primary" : "bg-gray-400"}`}
        disable={!selectedPackage}
        buttonColor={true}
        onPress={() => {
          if (profileData?.profile?.kycStatus !== "accepted") {
            showError("Yout KYC is not verified yet");
            return;
          }
          if (subscriptionPackage?.babyId) {
            router.navigate("/choosesubscription");
          } else {
            router.navigate({
              pathname: "/selectdependent",
              params: { sub: "true" },
            });
          }
        }}
      />
      <TouchableOpacity
        className="self-center my-3"
        onPress={() => router.navigate("/selectdependent")}
        disabled={!selectedPackage}
      >
        <Text
          className={`font-nunitoMedium ${selectedPackage ? "text-primary" : "text-gray-500"} text-[15px]`}
        >
          {" "}
          Start one day free trail
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
