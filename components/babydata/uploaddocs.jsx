import { Entypo, MaterialIcons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";
export default function UploadDocs({
  setHasMedicalHistory,
  setMedicalHistoryFiles,
  medicalHistoryFiles,
  setAllDocs,
  allDocs,
}) {
  const [selected, setSelected] = useState("yes"); // "yes" or "no"

  const pickDocument = async () => {
    let documents = await DocumentPicker.getDocumentAsync({
      multiple: true,
      copyToCacheDirectory: true,
    });

    if (!documents.canceled) {
      console.log("uploaded docs", documents.assets);
      setMedicalHistoryFiles(
        "document",
        documents.assets.map((file) => file.uri)
      );
      setAllDocs(documents.assets.map((file) => file.uri.split("/").pop()));
    }
  };
  console.log(medicalHistoryFiles);
  return (
    <View className="m-3">
      <Text className="font-interMedium">Significant Medical History *</Text>
      <View
        className={`flex-row w-44 ${
          Platform.OS === "ios" ? "bg-[#DDECFF]" : "bg-gray-300"
        } my-3 rounded-full p-1`}
        style={{ width: 140 }}
      >
        {/* Yes Button */}
        <TouchableOpacity
          onPress={() => {
            setSelected("yes");
            setHasMedicalHistory(true);
          }}
          className={`flex-1 items-center px-3 py-1 rounded-full ${
            selected === "yes" ? "bg-blue-500" : "bg-transparent"
          }`}
        >
          <Text
            className={`font-interMedium ${
              selected === "yes" ? "text-white" : "text-gray-600"
            }`}
          >
            Yes
          </Text>
        </TouchableOpacity>

        {/* No Button */}
        <TouchableOpacity
          onPress={() => {
            setSelected("no");
            setHasMedicalHistory(false);
          }}
          className={`flex-1 items-center px-3 py-1 rounded-full ${
            selected === "no" ? "bg-blue-500" : "bg-transparent"
          }`}
        >
          <Text
            className={`font-interMedium ${
              selected === "no" ? "text-white" : "text-gray-600"
            }`}
          >
            No
          </Text>
        </TouchableOpacity>
      </View>
      {selected === "yes" && (
        <TouchableOpacity
          onPress={pickDocument}
          className="bg-white p-3 mt-2 rounded-lg py-10 pt-5 border-gray-200 border-dashed border-[1px]"
        >
          <View className="flex-row items-center gap-x-2 self-center">
            <MaterialIcons name="file-upload" size={24} color="#5D5D5D" />
            <Text className="text-[#5D5D5D]">Upload Document up-to 1mb</Text>
          </View>
          <Text className="text-[#5D5D5D] text-sm text-center my-2">
            Format: PNG & JPG
          </Text>
        </TouchableOpacity>
      )}
      {allDocs.length > 0 && (
        <View className="p-3 bg-white rounded-lg mt-3">
          {allDocs.map((Item, index) => {
            return (
              <View
                key={index}
                className="flex flex-row justify-between items-center"
              >
                <Text>{Item}</Text>
                <TouchableOpacity
                  onPress={() => {
                    const res = allDocs.filter((item, _) => item !== Item);
                    console.log("filter result", res);
                    setAllDocs(res);
                    setHasMedicalHistory(res);
                  }}
                >
                  <Entypo name="circle-with-cross" size={24} color="black" />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}
