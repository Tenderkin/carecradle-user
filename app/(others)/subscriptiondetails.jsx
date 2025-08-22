import { ScrollView, Text } from "react-native";
import Subscriptiondetailscard from "../../components/cards/subscriptiondetailscard";
import CustomHeader from "../../components/customHeader";
export default function Subscriptiondeatils() {
  return (
    <ScrollView style={{ paddingBottom: 100 }} className="flex-1 bg-background">
      <CustomHeader title={"Subscription Details"} />
      <Text className="m-3 p-2 font-interMedium text-[15px]">Current Plan</Text>
      <Subscriptiondetailscard />
      <Subscriptiondetailscard previous={true} />
    </ScrollView>
  );
}
