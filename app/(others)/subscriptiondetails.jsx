import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Subscriptiondetailscard from "../../components/cards/subscriptiondetailscard";
import CustomHeader from "../../components/customHeader";
import { SubscriptionDetailsApi } from "../../services/calls";
import { RFValue } from "react-native-responsive-fontsize";

// Empty State Component
const NoSubscriptionState = ({ onExplorePressed }) => {
  return (
    <View className="flex-1 justify-center items-center px-6 py-12">
      {/* Icon or Illustration */}
      <View className="w-24 h-24 bg-gray-100 rounded-full justify-center items-center mb-6">
        <Text className="text-4xl">📋</Text>
      </View>

      {/* Main Message */}
      <Text className="font-nunitoBold text-xl text-gray-900 text-center mb-3">
        No Active Subscription
      </Text>

      {/* Description */}
      <Text className="font-nunitoRegular text-gray-600 text-center text-base leading-6 mb-8">
        You don't have any active subscriptions yet. Explore our plans to find
        the perfect fit for your needs.
      </Text>

      {/* Action Button */}
      <TouchableOpacity
        className="bg-primary px-8 py-4 rounded-lg"
        onPress={onExplorePressed}
      >
        <Text className="font-nunitoMedium text-white text-base">
          Explore Plans
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default function Subscriptiondeatils() {
  const {
    data: subscriptionDetails,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["subscriptionDetails"],
    queryFn: SubscriptionDetailsApi,
  });

  const handleExplorePlans = () => {
    router.replace("/(subscription)");
  };

  const subscriptions = subscriptionDetails?.data?.subscriptions || [];
  const hasSubscriptions = subscriptions.length > 0;

  console.log("subscriptionDetails", subscriptions);

  return (
    <ScrollView style={{ paddingBottom: 100 }} className="flex-1 bg-background">
      <CustomHeader title={"Subscription Details"} />

      {/* Show loading state if needed */}
      {isLoading ? (
        <View className="flex-1 justify-center items-center py-12">
          <Text className="font-nunitoMedium text-gray-600">Loading...</Text>
        </View>
      ) : hasSubscriptions ? (
        <>
          <Text className="m-3 p-2 font-nunitoMedium text-[15px]">
            Current Plan
          </Text>
          {subscriptions.map((item, index) => (
            <Subscriptiondetailscard
              key={index}
              data={item}
              previous={item.status === "Active" ? false : true}
            />
          ))}
        </>
      ) : (
        <View className="flex-1 justify-center items-center py-12">
          <NoSubscriptionState onExplorePressed={handleExplorePlans} />
        </View>
      )}
    </ScrollView>
  );
}
