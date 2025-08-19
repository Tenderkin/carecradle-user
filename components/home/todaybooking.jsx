
import { AntDesign, FontAwesome } from "@expo/vector-icons"
import { Text, TouchableOpacity, View } from "react-native"
import MingNurseIcon from "../../assets/svgs/mingcute_nurse"

export const TodayBookingCard = () => {
    return (
        <View className="bg-[#ECEEFF] p-4  mb-10 rounded-lg flex flex-row justify-between relative">
            <View className="mt-4">
                <AntDesign name="user" size={24} color="black" />
            </View>
            <View>
                <Text className="text-[14px] font-medium">Nurse Name</Text>
                <Text className="mt-3 text-gray-700">Service - Care Lite</Text>
                <View className="flex flex-row items-center gap-x-3 mt-7">
                    <MingNurseIcon />
                    <Text>Exp: +2</Text>
                </View>
            </View>
            <View>
                <TouchableOpacity className="bg-primary p-2 px-3 rounded-full">
                    <Text className="text-white">10:00 AM - 6:00 PM</Text>
                </TouchableOpacity>
                <View className="flex flex-row items-center gap-x-3 mt-8">
                    <View className="bg-primary px-[6px] py-[4px] rounded-full">
                        <FontAwesome name="phone" size={17} color="white" />
                    </View>
                    <Text className="text-primary">+91 8956451201</Text>
                </View>
            </View>
            <View className="flex flex-row items-center absolute -top-3 px-2 -left-4 bg-[#C2C6FF] rounded-full gap-x-2 p-2 transform -rotate-12">
                <AntDesign name="star" size={15} color="black" />
                <Text>5</Text>
            </View>
        </View>
    )
}