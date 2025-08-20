
import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import images from "../../constants/images"
export const SelectSubPackageCard = ({ selectedPackage }) => {
    const { width } = Dimensions.get("window")
    return (
        <TouchableOpacity style={{ width: width / 2.5, height: width * 0.35 }} className={`rounded-lg  pb-[1px] ${selectedPackage && "border-[0.5px] border-primary"}`}>
            <Image source={selectedPackage ? images.selectedpackageframe : images.packageframe} className="w-full h-full rounded-lg" resizeMode="cover" />
            <View className="absolute bottom-0 left-0 top-0 p-2 rounded-lg">
                <Text className="text-lg font-semibold">Care Cradle</Text>
            </View>
            <View className="absolute bottom-0 left-0 right-0 p-2 rounded-lg flex flex-row items-center gap-x-3">
                <Text className="text-lg text-[#4225AE] font-semibold">₹22,500</Text>
                <Text>(15 days)</Text>
            </View>
        </TouchableOpacity>
    )
}