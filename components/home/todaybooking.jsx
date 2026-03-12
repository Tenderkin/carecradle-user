import { AntDesign, EvilIcons, FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Linking,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import BabyIcon from "../../assets/svgs/baby";
import MingNurseIcon from "../../assets/svgs/mingcute_nurse";
import NurseReviewModal from "../Modals/reviewModal";

export const TodayBookingCard = ({ data, onPress, loading }) => {
  const { width } = Dimensions.get("window");
  console.log("TOODAY BOKKING ", data);
  const [showModal, setShowModal] = useState(false);
  const [image, setImage] = useState(data?.nurseImage);
  const [imageError, setImageError] = useState(false);
  const rating = Number(data?.averageRating);
  return (
    <View
      className="bg-[#ECEEFF] p-4  mb-10 rounded-lg flex flex-row gap-x-2 justify-between relative"
      style={{
        height: width * 0.33,
      }}
    >
      <View className="mt-4">
        {imageError ? (
          <EvilIcons name="user" size={32} color="black" />
        ) : (
          <Image
            source={{
              uri: `${process.env.EXPO_PUBLIC_BASEURL}${data?.nurseImage}`,
            }}
            className="w-7 h-7 rounded-full"
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        )}
      </View>
      <View className="flex-1 ">
        <Text
          className="text-[14px] font-nunitoMedium "
          style={{ fontSize: RFValue(10.5) }}
        >
          {data?.nurseName}
        </Text>
        <Text
          className="mt-3 text-gray-700 font-nunitoRegular"
          style={{ fontSize: RFValue(10) }}
        >
          Service - {data?.service}
        </Text>
        <View className="flex flex-row items-center gap-x-3 mt-3">
          <MingNurseIcon />
          <Text className="font-nunitoRegular" style={{ fontSize: RFValue(9) }}>
            Exp: {data?.experience}
          </Text>
        </View>
      </View>
      {data?.babyName && (
        <View className="absolute bottom-1 left-3  flex flex-row items-center gap-x-1">
          <BabyIcon />
          <Text
            className="font-nunitoRegular text-md text-primary"
            style={{ fontSize: RFValue(10) }}
          >
            {data?.babyName}
          </Text>
        </View>
      )}
      <View>
        <TouchableOpacity className="bg-primary p-2 px-3 rounded-full mb-3">
          <Text
            style={{ fontSize: RFValue(10) }}
            className={`text-white font-nunitoRegular text-center ${Platform.OS === "ios" && "text-sm"}`}
          >
            {data?.timeSlot}
          </Text>
        </TouchableOpacity>
        {!data?.isCheckInCompleted && (
          <TouchableOpacity className=" p-2 px-3 rounded-full">
            <Text className=" font-nunitoRegular text-center  text-black">
              CheckIn-{data?.checkInOtp}
            </Text>
          </TouchableOpacity>
        )}
        {!data?.isCheckoutCompleted && data?.isCheckInCompleted && (
          <TouchableOpacity
            className=" p-2 px-3 rounded-full"
            onPress={async () => {
              await onPress()
              setShowModal(true);
              setImage(data?.nurseImage);
            }}
          // disabled={data?.checkOutOtp === undefined}
          >
            {
              loading ?
                <ActivityIndicator size={"small"} color={"#5F47FF"} />
                :
                <Text className=" font-nunitoRegular  text-center underline text-[#0000ff]">
                  Checkout
                </Text>

            }

          </TouchableOpacity>
        )}
        <View className="flex flex-row items-center gap-x-1 absolute bottom-0 right-3">
          <View className="bg-primary px-[6px] py-[4px] rounded-full">
            <FontAwesome name="phone" size={17} color="white" />
          </View>
          <TouchableOpacity
            onPress={() => Linking.openURL(`tel:${data?.phone}`)}
          >
            <Text
              className={`text-primary font-nunitoRegular ${Platform.OS === "ios" && "text-md"}`}
              style={{ fontSize: RFValue(11) }}
            >
              +91{data?.phone}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* {data?.averageRating !== "0.00" ||
        (data?.averageRating !== "0" && (
          <View className="flex flex-row items-center absolute -top-3 px-2 -left-4 bg-[#C2C6FF] rounded-full gap-x-2 p-2 transform -rotate-12">
            <AntDesign name="star" size={15} color="black" />
            <Text className="font-nunitoBold text-black text-[12px]">
              {Number(data?.averageRating) % 1 === 0
                ? parseInt(data?.averageRating, 10)
                : Number(data?.averageRating)}
            </Text>
          </View>
        ))} */}
      {rating > 0 && (
        <View className="flex flex-row items-center absolute -top-3 px-2 -left-4 bg-[#C2C6FF] rounded-full gap-x-2 p-2 transform -rotate-12">
          <AntDesign name="star" size={15} color="black" />
          <Text className="font-nunitoBold text-black text-[12px]">
            {Number.isInteger(rating) ? parseInt(rating, 10) : rating}
          </Text>
        </View>
      )}
      <NurseReviewModal
        isModalVisible={showModal}
        onclose={() => setShowModal(false)}
        image={data?.nurseImage}
        name={data?.nurseName}
        otp={data?.checkOutOtp}
        dateId={data?.dateId}
      />
    </View>
  );
};
