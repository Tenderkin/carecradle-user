import { Text, TouchableOpacity, View } from "react-native";
import BabyIcon from "../../assets/svgs/baby";
import Custombutton from "../custombutton";

export default function Subscriptiondetailscard({ previous = false }) {
  return (
    <View
      className="bg-white  p-4 rounded-lg relative mb-10"
      style={{
        marginHorizontal: 20,
        elevation: 10,
      }}
    >
      <View className="flex flex-row justify-between items-start pt-5">
        <View>
          <Text className="text-black text-[16px] font-bold">
            Care Plus Subscription
          </Text>
          <Text className="text-[14px] my-2">8 Hours daily care</Text>
          <Text className="text-[14px] ">₹75,000/ Month</Text>
        </View>
        <View
          className="bg-green-400 px-5 py-3 rounded-full"
          style={{ backgroundColor: "#189849", borderRadius: 50 }}
        >
          <Text className="text-center text-white">Active</Text>
        </View>
      </View>
      <View
        className="flex flex-row justify-center items-center gap-x-3 my-5 mx-5"
        style={{
          margin: 20,
        }}
      >
        <View
          className="bg-[#ECEEFF] p-3 rounded-md px-7 self-start "
          style={{
            paddingVertical: 20,
          }}
        >
          <Text className="font-interMedium text-[14px]">28 days</Text>
          <Text>Until next renewal</Text>
          <Text className="text-[14px] font-interMedium mt-7">
            Remaining Days
          </Text>
          <Text className="text-[11px]"></Text>
        </View>
        <View
          className="bg-[#ECEEFF] p-3 rounded-md px-7 self-start "
          style={{
            paddingVertical: 20,
          }}
        >
          <Text className="font-interMedium text-[14px]">0 left</Text>
          <Text>Until next renewal</Text>
          <Text className="text-[14px] font-interMedium mt-7">Pause Days:</Text>
          <Text className="text-[11px]">16th - 18th</Text>
        </View>
      </View>
      {!previous && (
        <View className="flex flex-row items-center gap-x-3 justify-center mt-4">
          <TouchableOpacity className="border border-[#5F47FF] rounded-lg p-3 flex-1">
            <Text className="text-[#5F47FF] text-center">
              Pause Subscription
            </Text>
          </TouchableOpacity>
          <Custombutton
            label={"Video Consultation"}
            // onPress={handleSubmit}
            buttonstyles={"flex-1"}
            textstyle={"font-bold text-white"}
          />
        </View>
      )}
      {previous && (
        <Text className="text-[#252525]">Date: June 13th, 2025</Text>
      )}
      {/**baby icon */}
      <View
        className="flex flex-row items-center gap-x-2 bg-[#C2DCFF] absolute -top-3 px-2 py-1"
        style={{
          backgroundColor: "#C2DCFF",
          borderRadius: 50,
        }}
      >
        <BabyIcon />
        <Text>Baby 1</Text>
      </View>
    </View>
  );
}
