import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native"
import images from "../../constants/images"
import VideoIcon from "../../assets/svgs/videoicon"
import { AntDesign, Feather } from "@expo/vector-icons"


export const JoinYogaSession=()=>{
    const {width}=Dimensions.get("window")
    return(
        <View className="self-center mb-7 rounded-lg relative" style={{width:width-30,height:width*0.45}}>
           <Image source={images.videocall} className="w-full h-full rounded-lg" resizeMode="cover"/>
           <View className="absolute flex flex-row items-start top-3 left-3 gap-x-3">
            <VideoIcon/>
            <View>
                <Text className="text-[14px] font-medium">Join Our Yoga Session</Text>
                <View className="flex flex-row items-start gap-x-4 mt-6">
                    <AntDesign name="user" size={24} color="black" />
                    <View>
                        <Text className="text-[14px] font-medium">Yoga Instructor Name</Text>
                        <View className="mt-4 flex flex-row items-center flex-wrap gap-x-4" >
                            <Text className="text-[13px]">Date: 14th June, 2025</Text>
                            <Text className="text-[13px]">Time: 3:00PM</Text>
                        </View>
                    </View>
                </View>
            </View>
           </View>
           {/*button*/}
           <TouchableOpacity className="absolute bottom-0 right-6 bg-primary p-3 rounded-full flex flex-row items-center gap-x-3">
            <Text className="text-white font-medium">Join Now</Text>
            <View className="border-white border rounded-full p-1">
                <Feather name="arrow-right" size={17} color="white" />
            </View>
           </TouchableOpacity>
        </View>
    )
}