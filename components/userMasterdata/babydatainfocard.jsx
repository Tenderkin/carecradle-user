import { Entypo, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BabyIcon from "../../assets/svgs/baby";
import images from "../../constants/images";
import { useModal } from "../../context/modalcontext";

export default function Babydatainfocard({ selected }) {
  const { ShowGlobalModal } = useModal();
  const { width } = Dimensions.get("window");
  const [showDropdown, setDropdown] = useState(false);

  return (
    <TouchableOpacity
      className="w-full bg-[#ECEEFF] rounded-lg relative"
      style={{ width: width * 0.9, alignSelf: "center", height: width * 0.45 }}
    >
      {selected && (
        <Image
          source={images.selectbabyframe}
          className="w-full h-full rounded-lg"
        />
      )}

      <View className="absolute top-2 left-5 ">
        <View className="flex flex-row items-start gap-x-3">
          <BabyIcon />
          <View>
            <Text
              className={`${!selected ? "text-[#252525]" : "text-white"} font-interMedium text-[15px]`}
            >
              Baby Name
            </Text>
            <View className="pt-2">
              <Text
                className={`${!selected ? "text-[#4F4F4F]" : "text-white"}`}
              >
                Date Of Birth - 12th Jan, 2025
              </Text>
              <Text
                className={`${!selected ? "text-[#4F4F4F]" : "text-white"} my-1`}
              >
                Gestational Age - 2 Months Old
              </Text>
              <Text
                className={`${!selected ? "text-[#4F4F4F]" : "text-white"} `}
              >
                Gender - Boy
              </Text>
            </View>
          </View>
        </View>
      </View>

      <TouchableOpacity
        className="absolute top-2"
        style={{ right: 10 }}
        onPress={() => setDropdown(!showDropdown)}
      >
        <Entypo
          name="dots-three-horizontal"
          size={24}
          color={!selected ? "#4F4F4F" : "white"}
        />
      </TouchableOpacity>

      {/* Updated dropdown with transparent background */}
      {showDropdown && (
        <View
          className="absolute"
          style={{
            right: 10,
            width: 66,
            top: 30,
            backgroundColor: "transparent", // Make container transparent
          }}
        >
          <TouchableOpacity
            className="rounded-lg p-2 mb-1"
            style={{
              backgroundColor: "white",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text className="text-black text-center text-sm">Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="rounded-lg p-2"
            style={{
              backgroundColor: "white",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
            onPress={() => {
              ShowGlobalModal(
                true, // show modal
                "Are You Sure You Want to Delete?", // title
                "Lorem ipsum dolor sit amet consectetur. Mi faucibus consectetur non condimentum feugiat malesuada", // description
                () => router.push("/paymentsuccess"), // event when pressing Yes,
                "Continue",
                true,
                () => Alert.alert("delted")
              );
            }}
          >
            <Text className="text-black text-center text-sm">Delete</Text>
          </TouchableOpacity>
        </View>
      )}

      <View className="absolute bottom-4 left-5 right-5">
        <Text
          className={`${!selected ? "text-[#252525]" : "text-white"} font-interMedium`}
        >
          Note:
        </Text>
        <Text
          className={`${!selected ? "text-[#4F4F4F]" : "text-white"} flex-wrap`}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          Lorem ipsum dolor sit amet consectetur
        </Text>
      </View>

      <View
        className="bg-white shadow-xl absolute -bottom-2 right-0 p-2 px-3 rounded-full flex flex-row items-center gap-x-3"
        style={{
          bottom: -25,
          elevation: 10,
          right: -6,
        }}
      >
        <MaterialIcons name="favorite-border" size={24} color="#253BAE" />
        <Text className="text-primary">Care Lite Package</Text>
      </View>
    </TouchableOpacity>
  );
}
