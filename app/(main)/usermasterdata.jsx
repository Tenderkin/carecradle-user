import { router, useLocalSearchParams } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import Babydatainfocard from "../../components/userMasterdata/babydatainfocard";
import { useModal } from "../../context/modalcontext";

export default function Usermasterdata() {
  const { ShowGlobalModal } = useModal();
  const { coimgFrom } = useLocalSearchParams();
  return (
    <View className="flex-1 bg-background">
      <CustomHeader
        title="Master Data"
        handlingroute={() => {
          router.replace("/(home)");
          // router.dismissAll();
        }}
      />

      <Text className="font-interMedium text-xl p-3 m-2 text-[#252525]">
        Your Dependent
      </Text>
      <Babydatainfocard />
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
          onPress={() => router.push("/updateslotinprofile")}
          buttonstyles={"flex-1"}
          textstyle={"font-bold text-white"}
        />
      </View>
    </View>
  );
}
