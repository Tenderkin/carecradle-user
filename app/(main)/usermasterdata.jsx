import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import Babydatainfocard from "../../components/userMasterdata/babydatainfocard";
import { useModal } from "../../context/modalcontext";
import { AllBabiesApi } from "../../services/calls";

export default function Usermasterdata() {
  const [selectedBaby, setSelectedbaby] = useState("");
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

      <Text className="font-interMedium text-xl p-3 m-2 text-[#252525]">
        Your Dependent
      </Text>
      {allbabies?.data?.babies.length > 0 ? (
        allbabies?.data?.babies.map((baby, index) => {
          return (
            <Babydatainfocard
              key={index}
              data={baby}
              selectedBaby={selectedBaby}
              setSelectedbaby={setSelectedbaby}
            />
          );
        })
      ) : (
        <View className="flex-1 justify-center items-center">
          <Text>No baby found</Text>
        </View>
      )}
      <View
        className="flex flex-row items-center gap-x-3 justify-center mx-4 "
        style={{
          marginVertical: 70,
        }}
      >
        <TouchableOpacity
          className="border border-[#5F47FF] rounded-lg p-3 flex-1"
          onPress={() => router.push("/editbabydata")}
        >
          <Text className="text-[#5F47FF] text-center">Add New Member</Text>
        </TouchableOpacity>
        <Custombutton
          label={"Update Slot"}
          onPress={() => {
            if (!selectedBaby) {
              return;
            }
            router.push("/updateslot");
          }}
          buttonstyles={"flex-1"}
          textstyle={"font-bold text-white"}
        />
      </View>
    </View>
  );
}
