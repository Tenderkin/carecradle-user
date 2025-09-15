import { useQuery } from "@tanstack/react-query";
import RadioButtonGroup, { RadioButtonItem } from "expo-radio-button";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RadioButton } from "react-native-paper";
import Selectbabycard from "../../components/cards/selectbabycard";
import CustomHeader from "../../components/customHeader";
import Custombutton from "../../components/custombutton";
import { useSubContext } from "../../context/subscriptioncontext";
import { AllBabiesApi } from "../../services/calls";
import ContentData from "../../utlis/content";
export default function Selectdependent() {
  const { sub } = useLocalSearchParams();
  const { storePackageData, RemovePackageData } = useSubContext();
  const [checked, setChecked] = useState("Select from user master data.");
  const [selectBaby, setSelectbaby] = useState("");
  const [err, setErr] = useState("");
  const { data } = useQuery({
    queryKey: ["allbabies"],
    queryFn: AllBabiesApi,
  });
  console.log("baby data", data);

  useEffect(() => {
    return () => {
      RemovePackageData();
    };
  }, []);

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
        <Text className="font-nunitoRegular">
          {ContentData.selectDependent}
        </Text>
      </View>
      {/* <Dependentcard /> */}
      {/**select dependent */}
      <View className="mx-10 p-4 bg-white shadow-md rounded-md mt-10 ">
        <Text className="font-nunitoMedium text-[14px]">Select Dependent</Text>
        <Text className="my-1 text-[11px] font-nunitoRegular">
          {ContentData.selectDependent}
        </Text>
        <View>
          {Platform.OS === "android" ? (
            <View className="flex flex-row items-center gap-x-3">
              <RadioButton
                value="first"
                status={
                  checked === "Select from user master data."
                    ? "checked"
                    : "unchecked"
                }
                onPress={() => setChecked("Select from user master data.")}
              />
              <Text className="text-[13px] font-nunitoMedium">
                Select from user master data.
              </Text>
            </View>
          ) : (
            <RadioButtonGroup
              containerStyle={{
                marginBottom: 10,
                flexDirection: "col",
                gap: 25,
                marginTop: 4,
              }}
              name="selectbaby"
              selected={checked}
              onSelected={(value) => checked(value)}
              radioBackground="#5F47FF"
            >
              <RadioButtonItem
                value={"Select from user master data."}
                style={{ width: 16, height: 16, borderRadius: 50 }}
                // label={"Select from user master data."} // simple
                label={
                  <Text
                    style={{
                      fontFamily: "nunitoMedium",
                      fontSize: 13,
                      color: "#000",
                    }}
                    className="font-nunitoMedium"
                  >
                    Select from user master data.
                  </Text>
                }
                radioStyle={{
                  width: 20,
                  height: 20,
                  borderRadius: 10, // outer circle
                  borderWidth: 2,
                  borderColor: "#5F47FF",
                }}
                radioInnerStyle={{
                  borderRadius: 10, // inner dot
                }}
                // OR if you want custom label styling:
                // label={<Text style={{ marginLeft: 10 }}>{item}</Text>}
              />
            </RadioButtonGroup>
          )}
          {Platform.OS === "android" ? (
            <View className="flex flex-row items-center gap-x-3">
              <RadioButton
                value="second"
                status={
                  checked === "Add new dependents." ? "checked" : "unchecked"
                }
                onPress={() => {
                  // setChecked("second");
                  router.navigate("/editbabydata");
                }}
              />
              <Text className="text-[13px]">Add new dependents.</Text>
            </View>
          ) : (
            <RadioButtonGroup
              containerStyle={{
                marginBottom: 10,
                flexDirection: "col",
                gap: 25,
              }}
              name="selectbaby"
              selected={checked}
              onSelected={() => {
                // setChecked("second");
                router.navigate("/editbabydata");
              }}
              radioBackground="#5F47FF"
            >
              <RadioButtonItem
                value={"Add new dependents."}
                style={{ width: 16, height: 16, borderRadius: 50 }}
                label={
                  <Text
                    style={{
                      fontFamily: "nunitoMedium",
                      fontSize: 13,
                      color: "#000",
                    }}
                  >
                    Add new dependents.
                  </Text>
                }
                radioStyle={{
                  width: 20,
                  height: 20,
                  borderRadius: 10, // outer circle
                  borderWidth: 2,
                  borderColor: "#5F47FF",
                }}
                radioInnerStyle={{
                  borderRadius: 10, // inner dot
                }}
                // OR if you want custom label styling:
                // label={<Text style={{ marginLeft: 10 }}>{item}</Text>}
              />
            </RadioButtonGroup>
          )}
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
          <Text className="text-center py-3 font-nunitoMedium text-primary">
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
          <Text className="text-[#5F47FF] text-center font-nunitoRegular">
            Cancel
          </Text>
        </TouchableOpacity>
        <Custombutton
          label={"Continue"}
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
