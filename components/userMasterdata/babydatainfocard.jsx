import { Entypo } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import BabyIcon from "../../assets/svgs/baby";
import images from "../../constants/images";
import { useModal } from "../../context/modalcontext";
import { formatDate } from "../../helpers/dateformate";
import { isSubscriptionEnded } from "../../helpers/isSubscriptionend";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { DeleteBaby } from "../../services/calls";

export default function Babydatainfocard({
  selected,
  data,
  selectedBaby,
  setSelectedbaby,
  setBabySubscriptionId,
  setPackageid,
}) {
  const { ShowGlobalModal } = useModal();
  const { width } = Dimensions.get("window");
  const [showDropdown, setDropdown] = useState(false);
  const DeleteBabyMutation = useCustomMutation(DeleteBaby, "allbabies");
  useMutationEffect({
    isSuccess: DeleteBabyMutation.isSuccess,
    isError: DeleteBabyMutation.isError,
    onSuccess: async () => {
      const successData = DeleteBabyMutation;
      console.log("success baby deleted", successData);
      const statusCode = DeleteBabyMutation.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("sdfdfddf");
      }
    },
    onError: () => {
      const errorMsg =
        DeleteBabyMutation.error?.response?.data?.message ||
        "Internal server error";
      // console.log(errorMsg);
      //   setApiErr(errorMsg);
    },
  });
  return (
    <TouchableOpacity
      onPress={() => {
        setSelectedbaby(data?._id);
        if (!isSubscriptionEnded(data?.subscriptionEndDate)) {
          setBabySubscriptionId(data?.subscriptionId);
          setPackageid(data?.packageId);
        }

        setDropdown(false);
      }}
      className="w-full bg-[#ECEEFF] rounded-lg relative mb-10"
      style={{
        width: width * 0.9,
        alignSelf: "center",
        height: data?.note ? width * 0.45 : width * 0.35,
      }}
    >
      {selectedBaby === data?._id && (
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
              className={`${selectedBaby !== data?._id ? "text-[#252525]" : "text-white"} font-nunitoMedium text-[15px]`}
            >
              {data?.name}
            </Text>
            <View className="pt-2 ">
              <Text
                className={`${selectedBaby !== data?._id ? "text-[#4F4F4F]" : "text-white"} font-nunitoRegular`}
              >
                Date Of Birth - {formatDate(data?.dob)}
              </Text>
              <Text
                className={`w-[90%] ${selectedBaby !== data?._id ? "text-[#4F4F4F]" : "text-white"} my-1 font-nunitoRegular`}
              >
                Gestational Age - {data?.age} Old 
              </Text>
              <Text
                className={`${selectedBaby !== data?._id ? "text-[#4F4F4F]" : "text-white"} font-nunitoRegular`}
              >
                Gender - {data?.gender}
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
          color={selectedBaby !== data?._id ? "#4F4F4F" : "white"}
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
            onPress={() => {
              router.navigate({
                pathname: "/editbabydata",
                params: { babyId: data?._id },
              });
            }}
          >
            <Text className="text-black text-center text-sm font-nunitoRegular">
              Edit
            </Text>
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
                "Are You Sure You Want to Remove This Dependent?", // title
                "We just want to be sure deleting means this information will be gone forever.", // description
                () => router.navigate("/paymentsuccess"), // event when pressing Yes,
                "Continue",
                true,
                () => {
                  DeleteBabyMutation.mutate(data?._id);
                }
              );
            }}
          >
            <Text className="text-black text-center text-sm font-nunitoRegular">
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {data?.note && (
        <View className="absolute bottom-4 left-5 right-5">
          <Text
            className={`${selectedBaby !== data?._id ? "text-[#252525]" : "text-white"} font-nunitoMedium`}
          >
            Note:
          </Text>
          <Text
            className={`${selectedBaby !== data?._id ? "text-[#4F4F4F]" : "text-white"} flex-wrap font-nunitoRegular`}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {data?.note}
          </Text>
        </View>
      )}

      {data?.subscribedPackageName && !isSubscriptionEnded(data?.subscriptionEndDate) && (
        <View
          className="bg-white shadow-xl absolute -bottom-2 right-0 p-2 px-3 rounded-full flex flex-row items-center gap-x-3"
          style={{
            bottom: -25,
            elevation: 10,
            right: -6,
          }}
        >
          {/* <MaterialIcons name="favorite-border" size={24} color="#253BAE" /> */}
          <Image
            source={{
              uri: `${process.env.EXPO_PUBLIC_BASEURL}${data?.packagePic}`,
            }}
            className="w-6 h-6"
          />
          <Text className="text-primary">
            {data?.subscribedPackageName} package
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
