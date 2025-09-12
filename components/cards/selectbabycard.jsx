import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import BabyIcon from "../../assets/svgs/baby";
import images from "../../constants/images";
import { useSubContext } from "../../context/subscriptioncontext";
import { formatDate } from "../../helpers/dateformate";

export default function Selectbabycard({ data, isselectBaby, setSelectbaby }) {
  const { storePackageData } = useSubContext();
  const { width } = Dimensions.get("window");
  return (
    <TouchableOpacity
      style={{ width: width * 0.7, height: width * 0.32, borderRadius: 10 }}
      className="relative self-center rounded-lg mt-2 bg-[#ECEEFF]"
      onPress={() => {
        storePackageData({ babyId: data?._id });
        setSelectbaby(data?._id);
      }}
    >
      {isselectBaby && (
        <Image
          source={images.selectbabyframe}
          className="w-full h-full rounded-lg"
          resizeMode="cover"
        />
      )}
      <View className="absolute top-2 p-3">
        <BabyIcon />
        <Text
          className={`${!isselectBaby ? "text-black" : "text-white"} text-[14px] pt-2 pb-5 font-nunitoMedium`}
        >
          {data?.name}
        </Text>
        <Text
          className={`${!isselectBaby ? "text-black" : "text-white"} text-[13px]`}
        >
          DOB - {formatDate(data?.dob)}
        </Text>
        <Text
          className={`${!isselectBaby ? "text-black" : "text-white"} text-[13px]`}
        >
          AGE - {data?.age} Months Old
        </Text>
      </View>
    </TouchableOpacity>
  );
}
