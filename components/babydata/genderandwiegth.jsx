import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import GenderIcon from "../../assets/svgs/gender";

export default function GenderAndWeight({
  name,
  value,
  setValue,
  err,
  nameforweight,
  weightvalue,
  setWeightvalue,
  weighterr,
  nameforheight,
  heightvalue,
  setHeightvalue,
  heighterr,
  nameforcircumference,
  circumferencevalue,
  setCircumferencevalue,
  circumferenceerr,
}) {
  const [weightUnit, setWeightUnit] = useState("kg"); // 'kg' or 'lb'
  const [heightUnit, setHeightUnit] = useState("ft"); // 'cm' or 'in'

  const toggleWeightUnit = () => {
    setWeightUnit(weightUnit === "kg" ? "lb" : "kg");
  };
  const toggleHeightUnit = () => {
    setHeightUnit(heightUnit === "ft" ? "cm" : "ft");
  };

  return (
    <View>
      <View className="m-3 flex-1 flex-row gap-x-3 items-center">
        <View className="flex-1">
          <Text className="font-interMedium text-[14px]">Gender *</Text>
          <View className="bg-white p-2 mt-2 rounded-lg flex flex-row items-center gap-x-2">
            <GenderIcon />
            <TextInput
              className="flex-1"
              placeholder="Select"
              value={value}
              name={name}
              onChangeText={setValue}
            />
          </View>
          {err && <Text className="text-red-500 text-xs mt-1">{err}</Text>}
        </View>

        <View className="flex-1">
          <Text className="font-interMedium text-[14px]">Birth Weight *</Text>
          <View className="bg-white p-2 mt-2 rounded-lg flex flex-row items-center gap-x-2">
            <TextInput
              className="flex-1"
              placeholder={`Enter`}
              keyboardType="numeric"
              value={weightvalue}
              name={nameforweight}
              onChangeText={setWeightvalue}
            />

            {/* Weight Unit Switch */}
            <TouchableOpacity
              onPress={toggleWeightUnit}
              className="flex-row bg-gray-100 rounded-full p-1"
            >
              <View
                className={`px-3 py-1 rounded-full ${weightUnit === "lb" ? "bg-blue-500 rounded-full" : "bg-transparent"}`}
              >
                <Text
                  className={`text-xs font-interMedium ${weightUnit === "lb" ? "text-white" : "text-gray-600"}`}
                >
                  lb
                </Text>
              </View>
              <View
                className={`px-3 py-1 rounded-full ${weightUnit === "kg" ? "bg-blue-500 rounded-full" : "bg-transparent"}`}
              >
                <Text
                  className={`text-xs font-interMedium ${weightUnit === "kg" ? "text-white" : "text-gray-600"}`}
                >
                  kg
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View className="m-3 flex-1 flex-row gap-x-3 items-center">
        <View className="flex-1">
          <Text className="font-interMedium text-[14px]">Height/Length *</Text>
          <View className="bg-white p-2 mt-2 rounded-lg flex flex-row items-center gap-x-2">
            <TextInput
              className="flex-1"
              placeholder={`Enter`}
              keyboardType="numeric"
              value={heightvalue}
              name={nameforheight}
              onChangeText={setHeightvalue}
            />

            <TouchableOpacity
              onPress={toggleHeightUnit}
              className="flex-row bg-gray-100 rounded-full p-1"
            >
              <View
                className={`px-3 py-1 rounded-full ${heightUnit === "ft" ? "bg-blue-500" : "bg-transparent"}`}
              >
                <Text
                  className={`text-xs font-interMedium ${heightUnit === "ft" ? "text-white" : "text-gray-600"}`}
                >
                  ft
                </Text>
              </View>
              <View
                className={`px-3 py-1 rounded-full ${heightUnit === "cm" ? "bg-blue-500" : "bg-transparent"}`}
              >
                <Text
                  className={`text-xs font-interMedium ${heightUnit === "cm" ? "text-white" : "text-gray-600"}`}
                >
                  cm
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          {heighterr && (
            <Text className="text-red-500 text-xs mt-1">{heighterr}</Text>
          )}
        </View>

        <View className="flex-1">
          <Text className="font-interMedium text-[14px]">
            Head Circumference *
          </Text>
          <View className="bg-white p-2 mt-2 rounded-lg flex flex-row items-center gap-x-2">
            <TextInput
              className="flex-1"
              placeholder="Enter"
              keyboardType="numeric"
              value={circumferencevalue}
              name={nameforcircumference}
              onChangeText={setCircumferencevalue}
            />
            <Text className="text-gray-500">cm</Text>
          </View>
          {circumferenceerr && (
            <Text className="text-red-500 text-xs mt-1">
              {circumferenceerr}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}
