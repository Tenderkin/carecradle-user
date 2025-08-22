import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { RadioButton } from "react-native-paper";
import Dependentcard from "../../components/cards/dependentcard";
import Selectbabycard from "../../components/cards/selectbabycard";
import CustomHeader from "../../components/customHeader";
import Custombutton from "../../components/custombutton";
export default function Selectdependent() {
  const [checked, setChecked] = useState("first");
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <CustomHeader title="Select Dependent" />
      <View className="p-3 m-3">
        <Text>
          Lorem ipsum dolor sit amet consectetur. Pharetra netus mattis faucibus
          tellus dui in.
        </Text>
      </View>
      <Dependentcard />
      {/**select dependent */}
      <View className="mx-10 p-4 bg-white shadow-md rounded-md mt-10 ">
        <Text className="font-interMedium text-[14px]">Select Dependent</Text>
        <Text className="my-1 text-[11px]">
          Lorem ipsum dolor sit amet consectetur.
        </Text>
        <View>
          <View className="flex flex-row items-center gap-x-3">
            <RadioButton
              value="first"
              status={checked === "first" ? "checked" : "unchecked"}
              onPress={() => setChecked("first")}
            />
            <Text className="text-[13px]">Select from user master data.</Text>
          </View>
          <View className="flex flex-row items-center gap-x-3">
            <RadioButton
              value="second"
              status={checked === "second" ? "checked" : "unchecked"}
              onPress={() => setChecked("second")}
            />
            <Text className="text-[13px]">Add new dependents.</Text>
          </View>
        </View>
        <Selectbabycard />
        <Selectbabycard />
        <Selectbabycard />
      </View>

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
