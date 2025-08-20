import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";

export default function UploadDocs() {
  const [selected, setSelected] = useState("yes"); // "yes" or "no"

  return (
    <View className="m-3">
      <Text className="font-medium">Significant Medical History *</Text>
      <View
        className={`flex-row w-44 ${
          Platform.OS === "ios" ? "bg-[#DDECFF]" : "bg-gray-300"
        } my-3 rounded-full p-1`}
          style={{ width: 140 }} 
      >
        {/* Yes Button */}
        <TouchableOpacity
          onPress={() => setSelected("yes")}
          className={`flex-1 items-center px-3 py-1 rounded-full ${
            selected === "yes" ? "bg-blue-500" : "bg-transparent"
          }`}
        >
          <Text
            className={`font-medium ${
              selected === "yes" ? "text-white" : "text-gray-600"
            }`}
          >
            Yes
          </Text>
        </TouchableOpacity>

        {/* No Button */}
        <TouchableOpacity
          onPress={() => setSelected("no")}
          className={`flex-1 items-center px-3 py-1 rounded-full ${
            selected === "no" ? "bg-blue-500" : "bg-transparent"
          }`}
        >
          <Text
            className={`font-medium ${
              selected === "no" ? "text-white" : "text-gray-600"
            }`}
          >
            No
          </Text>
        </TouchableOpacity>
     
      </View>
         {
            selected === "yes" && (
                <TouchableOpacity className="bg-white p-3 mt-2 rounded-lg py-10 pt-5 border-gray-200 border-dashed border-[1px]" >
                   <View className="flex-row items-center gap-x-2 self-center">
                    <MaterialIcons name="file-upload" size={24} color="#5D5D5D" />
                    <Text className="text-[#5D5D5D]">Upload Document up-to 1mb</Text>
                   </View>
                   <Text className="text-[#5D5D5D] text-sm text-center my-2">Format: PNG & JPG</Text>
                </TouchableOpacity>
            )
        }
    </View>
  );
}
