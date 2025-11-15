import { Entypo } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { useSubContext } from "../../context/subscriptioncontext";
import ReadMoreText from "../../helpers/ReadmeMore";

export const PackageCard = ({
  data,
  hideShowMore,
  setHideShowMore,
  setSelectedPackage,
  selectedPackage,
}) => {
  const { width } = Dimensions.get("window");
  const [showmore, setShowMore] = useState(false);
  const features = data?.features || [];
  const visibleFeatures = showmore ? features : features.slice(0, 3);
  const { storePackageData } = useSubContext();
  useEffect(() => {
    if (hideShowMore) {
      setShowMore(false);
    }
  }, [hideShowMore]);
  return (
    <TouchableOpacity
      onPress={async () => {
        await storePackageData({
          id: data?._id,
          name: data?.name,
          amount: data?.price,
          minDays:data?.minDays
        });
        setSelectedPackage(data?._id);
      }}
      className={`bg-third self-center rounded-lg relative ${selectedPackage === data?._id && "border border-primary"}`}
      style={{ width: width - 50 }}
    >
      {selectedPackage === data?._id && (
        <View className="absolute top-2 right-2 bg-primary p-1 rounded-full z-10">
          <Entypo name="check" size={20} color="white" />
        </View>
      )}
      <View className="self-center my-3">
        {/* <MaterialIcons name="favorite-border" size={27} color="#4225AE" /> */}
        <Image
          source={{ uri: `${process.env.EXPO_PUBLIC_BASEURL}${data?.pic}` }}
          resizeMode="cover"
          className="w-10 h-10"
        />
      </View>
      <Text
        className="font-nunitoBold text-[17px] text-center flex-1"
        style={{
          fontFamily: "InterBold",
        }}
      >
        {data?.name}
      </Text>
      {/* <ReadMoreText
        text={data?.name}
        fontName="nunitoBold"
        styles={"font-nunitoBold text-[17px] text-center flex-1"}
        // hideShowMore={hideShowMore}
      /> */}
      <View className="text-center my-2 flex flex-row justify-center items-center gap-x-2">
        <Text className="font-nunitoSemiBold">₹{data?.perDayPrice}</Text>
        <Text className="text-center text-[14px] font-nunitoSemiBold">
          / per day
        </Text>
        {/* <Text className="line-through font-nunitoRegular">
          ₹{data?.originalPrice}
        </Text> */}
      </View>
      {/* <Text className="text-center text-[12px] font-nunitoMedium">
        per month
      </Text> */}
      <View className="self-center border border-primary p-2 rounded-xl my-3 px-7">
        <Text
          className="text-primary text-center font-nunitoBold"
          style={{
            fontFamily: "InterBold",
          }}
        >
          {data?.duration} Hours Daily
        </Text>
      </View>
      {/* <Text className="text-center px-10 text-[#252525] font-nunitoMedium">
        {data?.description}
      </Text> */}

      <ReadMoreText
        text={data?.description}
        fontName="nunitoMedium"
        styles={"text-center px-10 text-[#252525] font-nunitoMedium"}
      />
      <Text
        className="font-nunitoBold px-6 my-2 text-[15px] mb-2"
        style={{
          fontFamily: "InterBold",
        }}
      >
        Available Time slots
      </Text>
      <View className="flex flex-row flex-wrap  justify-center items-start gap-x-5 mt-3">
        {data?.timeSlots.map((slot, index) => (
          <Text
            key={index}
            className="text-[#252525] mb-6 font-nunitoRegular border p-2 rounded-xl border-gray-600"
            style={{
              borderWidth: 0.6,
              borderColor: "#5F47FF",
            }}
          >
            {slot}
          </Text>
        ))}
      </View>
      <Text
        className="font-nunitoBold px-6  text-[15px] mb-2"
        style={{
          fontFamily: "InterBold",
        }}
      >
        Key features
      </Text>
      <View className="px-7">
        {visibleFeatures.map((item, index) => (
          <View key={index} className="flex flex-row items-center mb-1">
            <Entypo name="dot-single" size={20} color="black" />
            <Text className="text-[#252525] text-[14px] mb-1 font-nunitoRegular">
              {item}
            </Text>
          </View>
        ))}
      </View>
      {features.length > 3 && (
        <TouchableOpacity
          className="self-center my-4 border-b pb-1 border-primary"
          onPress={() => {
            if (hideShowMore) {
              setHideShowMore(false);
            }
            setShowMore(!showmore);
          }}
        >
          <Text className="text-primary font-nunitoMedium ">
            {!showmore ? "Show More" : "Show Less"}
          </Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};
