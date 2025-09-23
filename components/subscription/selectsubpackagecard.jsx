import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import images from "../../constants/images";
import { useSubContext } from "../../context/subscriptioncontext";

export const SelectSubPackageCard = ({
  selectedPackage,
  setSelectedPackage,
  name,
  amount,
  days,
}) => {
  const { width } = Dimensions.get("window");
  const { storePackageData } = useSubContext();
  return (
    <TouchableOpacity
      onPress={() => {
        setSelectedPackage(days);
        storePackageData({ days: days });
      }}
      style={{ width: width / 2.5, height: width * 0.35 }}
      className={`rounded-lg  pb-[1px] ${selectedPackage === days && "border-[0.5px] border-primary"}`}
    >
      <Image
        source={
          selectedPackage === days
            ? images.selectedpackageframe
            : images.packageframe
        }
        className="w-full h-full rounded-lg"
        resizeMode="cover"
      />
      <View className="absolute bottom-0 left-0 top-0 p-2 rounded-lg">
        <Text className="text-lg font-nunitoSemiBold">{name}</Text>
      </View>
      <View className="absolute bottom-0 left-0 right-0 p-2 rounded-lg flex flex-row items-center gap-x-3">
        <Text className="text-lg text-[#4225AE] font-nunitoSemiBold">
          ₹{amount}
        </Text>
        <Text className="font-nunitoMedium" style={{ fontSize: RFValue(9.5) }}>
          ({days} days)
        </Text>
      </View>
    </TouchableOpacity>
  );
};
