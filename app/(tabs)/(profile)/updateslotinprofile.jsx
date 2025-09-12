import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Dependentcard from "../../../components/cards/dependentcard";
import Custombutton from "../../../components/custombutton";
import CustomHeader from "../../../components/customHeader";
import { AllTimeSlots } from "../../../components/subscription/AllTimeSlots";

export default function Updateslot() {
  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 100 }}
      className="flex-1 bg-background"
    >
      <CustomHeader title="Update Slot" />
      <View className="p-3 m-3">
        <Text>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam earum
          iste molestiae voluptates blanditiis. Quam, debitis animi harum
          reiciendis dolores unde incidunt! Corporis, quam voluptatem vero iure
          exercitationem ex! Eligendi!
        </Text>{" "}
      </View>
      <Dependentcard title="Active Subscription" updateslot={true} />
      <Text className="m-2 px-6 text-sm font-nunitoMedium">
        *Heads up! You’re allowed to update your slots up to 2 times only.
      </Text>
      <AllTimeSlots title="Update Time Slots" desc="kjhjjgj" />
      <View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
        <TouchableOpacity className="border border-[#5F47FF] rounded-lg p-3 flex-1">
          <Text className="text-[#5F47FF] text-center">Cancel</Text>
        </TouchableOpacity>
        <Custombutton
          label={"Submit"}
          // onPress={handleSubmit}
          buttonstyles={"flex-1"}
          textstyle={"font-bold text-white"}
        />
      </View>
    </ScrollView>
  );
}
