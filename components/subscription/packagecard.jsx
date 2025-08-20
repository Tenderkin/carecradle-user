import { Entypo, MaterialIcons } from "@expo/vector-icons"
import { useState } from "react"
import { Dimensions, Text, TouchableOpacity, View } from "react-native"



export const PackageCard = () => {
    const { width } = Dimensions.get("window")
    const [showmore, setShowMore] = useState(false)
    return (
        <View className="bg-third self-center rounded-lg" style={{ width: width - 50 }}>
            <View className="self-center my-3">
                <MaterialIcons name="favorite-border" size={27} color="#4225AE" />
            </View>
            <Text className="font-bold text-[17px] text-center">Care Lite</Text>
            <View className="text-center my-2 flex flex-row justify-center items-center gap-x-2">
                <Text className="font-bold">
                    ₹45,000
                </Text>
                <Text className="line-through">
                    ₹75,000
                </Text>

            </View>
            <Text className="text-center text-[12px]">per month</Text>
            <View className="self-center border border-primary p-2 rounded-xl my-3 px-7">
                <Text className="text-primary text-center font-semibold">4 Hours Daily</Text>
            </View>
            <Text className="text-center px-10 text-[#252525]">Essential postpartum support for new
                mothers and new borns with basic daily
                assistence
            </Text>
            <Text className="font-semibold px-6 my-2 text-[15px] mb-2">Available Time slots</Text>
            <View className="flex flex-row justify-center items-center gap-x-5 my-3">
                <Text className="text-[#252525]">7:00AM - 11:00AM</Text>
                <Text className="text-[#252525]">7:00AM - 11:00AM</Text>
            </View>
            <Text className="font-semibold px-6 my-2 text-[15px] mb-2">Key features</Text>
            <View className="px-7">
                <Text><Entypo name="dot-single" size={20} color="black" /> Item 1</Text>
                <Text><Entypo name="dot-single" size={20} color="black" /> Item 1</Text>
                <Text><Entypo name="dot-single" size={20} color="black" /> Item 1</Text>
                {
                    showmore &&
                    <>

                        <Text><Entypo name="dot-single" size={20} color="black" /> Item 1</Text>
                        <Text><Entypo name="dot-single" size={20} color="black" /> Item 1</Text>
                        <Text><Entypo name="dot-single" size={20} color="black" /> Item 1</Text>
                    </>
                }

            </View>
            <TouchableOpacity className="self-center my-4 border-b pb-1 border-primary" onPress={() => {
                setShowMore(!showmore)
            }}>
                <Text className="text-primary font-medium ">{!showmore ? "Show More" : "Show Less"}</Text>
            </TouchableOpacity>
        </View>
    )
}