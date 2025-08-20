import { ScrollView, View } from "react-native"
import CustomHeader from '../../../components/customHeader';
import { SelectSubPackageCard } from "../../../components/subscription/selectsubpackagecard";
import { useState } from "react";
import CustomCalender from "../../../components/calenders/customCalender";
import { AllTimeSlots } from "../../../components/subscription/AllTimeSlots";


export default function ChooseSubscription() {
    const [selectedPackage, setSelectedPackage] = useState("jh");
    const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
    return (
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1 bg-background " contentContainerStyle={{ paddingBottom: 100 }}>
            <CustomHeader />
            <View className="flex flex-row items-center justify-center gap-x-3 mt-9 ">
                <SelectSubPackageCard setSelectedPackage={setSelectedPackage} selectedPackage={selectedPackage} />
                <SelectSubPackageCard />
            </View>
            <CustomCalender />
            <View className="mt-6">
            <AllTimeSlots setSelectedTimeSlot={setSelectedTimeSlot} selectedTimeSlot={selectedTimeSlot}/>

            </View>
        </ScrollView>
    )
}