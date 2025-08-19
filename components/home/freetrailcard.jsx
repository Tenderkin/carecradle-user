
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native"
import images from "../../constants/images"
export const FreeTrailCard = () => {
    const { width } = Dimensions.get("window")
    return (
        <View className="self-center my-3 mb-4">
            <View className="self-center" style={{ width: width - 50, height: width * 0.45 }}>
                <Image source={images.activesub} className="w-full h-full relative" resizeMode="cover" />
                <View className="absolute top-2 left-3">
                    <Text className="font-medium text-[16px]">Free Trail</Text>
                    <Text className="py-2 text-[14px] text-gray-700">Care Plus: 8 hrs</Text>
                    <Text className="pb-2 text-[13px] text-gray-700">Slot: 7:00 AM - 11:00 AM </Text>
                </View>
                <View className="absolute top-2 right-3 flex flex-col items-end">
                    <View className="items-start">
                        <Text className="text-[#4225AE] font-bold">3</Text>
                        <TouchableOpacity>
                            <Text className="text-[12px]">hours left</Text>
                        </TouchableOpacity>

                    </View>

                </View>
                <View className="absolute bottom-4 flex-1 flex-row items-center justify-center self-end px-3 gap-x-2">

                    <TouchableOpacity className="bg-primary p-3 rounded-md ">
                        <Text className="font-medium text-white">Subscribe Now</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}