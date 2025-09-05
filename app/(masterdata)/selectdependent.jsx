import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { RadioButton } from "react-native-paper";
import Selectbabycard from "../../components/cards/selectbabycard";
import CustomHeader from "../../components/customHeader";
import Custombutton from "../../components/custombutton";
import { useSubContext } from "../../context/subscriptioncontext";
import { AllBabiesApi } from "../../services/calls";
export default function Selectdependent() {
  const { sub } = useLocalSearchParams();
  const { storePackageData } = useSubContext();
  const [checked, setChecked] = useState("first");
  const [selectBaby, setSelectbaby] = useState("");
  const [err, setErr] = useState("");
  const { data } = useQuery({
    queryKey: ["allbabies"],
    queryFn: AllBabiesApi,
  });
  console.log("baby data", data);
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <CustomHeader
        title="Select Dependent"
        route={() => router.replace("/(subscription)")}
      />
      <View className="p-3 m-3">
        <Text>
          Lorem ipsum dolor sit amet consectetur. Pharetra netus mattis faucibus
          tellus dui in.
        </Text>
      </View>
      {/* <Dependentcard /> */}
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
              onPress={() => {
                // setChecked("second");
                router.navigate("/editbabydata");
              }}
            />
            <Text className="text-[13px]">Add new dependents.</Text>
          </View>
        </View>
        {data?.data?.babies.length > 0 ? (
          data?.data?.babies.map((baby, index) => {
            return (
              <Selectbabycard
                key={index}
                data={baby}
                isselectBaby={selectBaby === baby._id}
                setSelectbaby={(item) => {
                  setErr("");
                  setSelectbaby(item);
                }}
              />
            );
          })
        ) : (
          <Text className="text-center py-3 font-medium text-primary">
            You don’t have any babies added yet. Please add a baby to take a
            subscription.
          </Text>
        )}
      </View>
      {err && <Text className="text-red-500 text-center my-3">{err}</Text>}
      <View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
        <TouchableOpacity
          className="border border-[#5F47FF] rounded-lg p-3 flex-1"
          onPress={() => router.back()}
        >
          <Text className="text-[#5F47FF] text-center">Cancel</Text>
        </TouchableOpacity>
        <Custombutton
          label={"continue"}
          disable={data?.data?.babies.length === 0}
          onPress={() => {
            if (!selectBaby) {
              setErr("Please select baby");
              return;
            }
            if (sub === "true") {
              router.navigate("choosesubscription");
            } else {
              router.navigate("/freetrailsub");
            }
          }}
          buttonstyles={`flex-1 ${data?.data?.babies.length === 0 && "opacity-45"}`}
          textstyle={"font-bold text-white"}
        />
      </View>
    </ScrollView>
  );
}
