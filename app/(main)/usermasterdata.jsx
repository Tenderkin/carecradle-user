import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import Babydatainfocard from "../../components/userMasterdata/babydatainfocard";
import { useModal } from "../../context/modalcontext";
import { AllBabiesApi } from "../../services/calls";

export default function Usermasterdata() {
  const [selectedBaby, setSelectedbaby] = useState("");
  const [babySubscriptionId, setBabySubscriptionId] = useState("");
  const [packageid, setPackageid] = useState("");
  const [err, setErr] = useState("");
  const { ShowGlobalModal } = useModal();
  const { coimgFrom } = useLocalSearchParams();
  const { data: allbabies } = useQuery({
    queryKey: ["allbabies"],
    queryFn: AllBabiesApi,
  });
  console.log("all babies", allbabies);
  return (
    <View className="flex-1 bg-background">
      <CustomHeader title="Master Data" />
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 10,
          flex: allbabies?.data?.babies.length === 0 ? 1 : undefined,
        }}
      >
        <Text className="font-nunitoMedium text-xl p-3 m-2 text-[#252525]">
          Your Dependent
        </Text>
        {allbabies?.data?.babies.length > 0 ? (
          allbabies?.data?.babies.map((baby, index) => {
            return (
              <Babydatainfocard
                key={index}
                data={baby}
                selectedBaby={selectedBaby}
                setSelectedbaby={(id) => {
                  setErr("");
                  setSelectedbaby(id);
                }}
                setBabySubscriptionId={setBabySubscriptionId}
                setPackageid={setPackageid}
              />
            );
          })
        ) : (
          <View className="font-nunitoRegular flex-1 justify-center items-center">
            <Text className="text-gray-500 text-lg font-nunitoSemiBold">
              Get started by adding your baby's profile
            </Text>
          </View>
        )}

        {err !== "" && (
          <Text className="text-red-500 text-center mb-2">{err}</Text>
        )}
        <View
          className="flex flex-row items-center gap-x-3 justify-center mx-4 "
          style={{
            marginVertical: 70,
          }}
        >
          <TouchableOpacity
            className="border border-[#5F47FF] rounded-lg p-3 flex-1"
            onPress={() => router.navigate("/editbabydata")}
          >
            <Text className="font-nunitoRegular text-[#5F47FF] text-center">
              Add New Member
            </Text>
          </TouchableOpacity>
          <Custombutton
            label={"Update Time Slot"}
            disable={allbabies?.data?.babies.length === 0}
            onPress={() => {
              if (!selectedBaby) {
                setErr("Please select a member to update slot");
                return;
              }
              if (!babySubscriptionId) {
                setErr("This baby don't have active subscription");
                return;
              }
              console.log("selected baby", selectedBaby, babySubscriptionId);
              router.navigate({
                pathname: "/updateslot",
                params: {
                  id: selectedBaby,
                  subid: babySubscriptionId,
                  packageid: packageid,
                },
              });
            }}
            buttonstyles={`flex-1 ${allbabies?.data?.babies.length === 0 && "opacity-45"}`}
            textstyle={"font-nunitoRegular text-white"}
          />
        </View>
      </ScrollView>
    </View>
  );
}
