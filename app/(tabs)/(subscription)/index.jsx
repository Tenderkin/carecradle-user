import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { PackageCard } from "../../../components/subscription/packagecard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Custombutton from "../../../components/custombutton";
import AllPackagesCarosual from "../../../components/subscription/packagecarsual";

export default function index() {
  const insets = useSafeAreaInsets()
  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingBottom: 100, paddingTop: insets.top + 15 }}>
      <Text className="font-semibold text-[20px] text-center my-2 mb-6">Our care packages</Text>
      {/* <PackageCard /> */}
      <AllPackagesCarosual/>
      <Custombutton label="Select to continue" buttonstyles={"mx-10 mt-7 mb-4"} />
      <TouchableOpacity className="self-center my-3">
        <Text className="font-medium text-primary text-[15px]"> Start one day free trail</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
