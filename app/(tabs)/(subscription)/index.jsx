import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { PackageCard } from "../../../components/subscription/packagecard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Custombutton from "../../../components/custombutton";
import AllPackagesCarosual from "../../../components/subscription/packagecarsual";
import { useQuery } from "@tanstack/react-query";
import { AllPackagesApi } from "../../../services/calls";
import { useState } from "react";
export default function index() {
    const [selectedPackage, setSelectedPackage] = useState("");
  const insets = useSafeAreaInsets()
  const {data}=useQuery({
    queryKey: ["allpackages"],
    queryFn: AllPackagesApi,
  });
  console.log("all packages", data);
  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingBottom: 100, paddingTop: insets.top + 15 }}>
      <Text className="font-semibold text-[20px] text-center my-2 mb-6">Our care packages</Text>
      <AllPackagesCarosual packages={data?.data} setSelectedPackage={setSelectedPackage} selectedPackage={selectedPackage}/>
      <Custombutton label="Select to continue" buttonstyles={`mx-10 mt-7 mb-4 ${selectedPackage?"bg-primary":"bg-gray-400"}`} disable={!selectedPackage}/>
      <TouchableOpacity className="self-center my-3">
        <Text className="font-medium text-primary text-[15px]"> Start one day free trail</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
