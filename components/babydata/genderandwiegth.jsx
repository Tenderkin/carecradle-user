import { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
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
  setBirthWeightUnit,
  setheightUnit,
  heightUnitValue,
  weightUnitValue,
}) {
  const [weightUnit, setWeightUnit] = useState("kg"); // 'kg' or 'lb'
  const [heightUnit, setHeightUnit] = useState("ft"); // 'cm' or 'in'
  const [weight, setWeight] = useState(weightvalue);
  const [height, setHeight] = useState(heightvalue);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectGender, setselectetedGender] = useState("");

  useEffect(() => {
    setHeightUnit(heightUnitValue);
    setWeightUnit(weightUnitValue);
  }, [heightUnitValue, weightUnitValue]);

  const toggleWeightUnit = () => {
    setWeightUnit(weightUnit === "kg" ? "lb" : "kg");
    setBirthWeightUnit(weightUnit === "kg" ? "lb" : "kg");
    if (weightUnit === "kg") {
      setWeight((prev) => (prev * 2.20462).toFixed(2)); // kg → lb
      setWeightvalue((prev) => (prev * 2.20462).toFixed(2));
      setWeightUnit("lb");
      setBirthWeightUnit("lb");
    } else {
      setWeight((prev) => (prev / 2.20462).toFixed(2)); // lb → kg
      setWeightvalue((prev) => (prev / 2.20462).toFixed(2));
      setWeightUnit("kg");
      setBirthWeightUnit("kg");
    }
  };
  const toggleHeightUnit = () => {
    setHeightUnit(heightUnit === "ft" ? "cm" : "ft");
    setheightUnit(heightUnit === "ft" ? "cm" : "ft");
    if (heightUnit === "cm") {
      setHeight((prev) => (prev / 30.48).toFixed(2)); // cm → ft
      setHeightvalue((prev) => (prev / 30.48).toFixed(2));
      setHeightUnit("ft");
    } else {
      setHeight((prev) => (prev * 30.48).toFixed(2)); // ft → cm
      setHeightvalue((prev) => (prev * 30.48).toFixed(2));
      setHeightUnit("cm");
    }
  };

  const GenderOptions = ["Male", "Female", "Other"];

  const handleFeedingSelect = (gender) => {
    let value = "";
    setValue(gender);
    setselectetedGender(gender);
    setIsModalVisible(false);
  };

  const openModal = () => {
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  return (
    <View className="-mb-1 -mt-2">
      <View className="m-3 flex-1 flex-row gap-x-3 items-start ">
        <View className="flex-1 ">
          <Text className="font-nunitoMedium text-[14px]">Gender *</Text>
          <TouchableOpacity
            onPress={openModal}
            className="bg-white p-2 mt-2 rounded-lg flex flex-row items-center gap-x-2"
            style={{
              padding: 12,
            }}
          >
            <GenderIcon />
            <Text className="font-nunitoMedium">
              {value ? value : "Select Gender"}
            </Text>
            {/* <TextInput
              className="flex-1"
              placeholder="Select"
              value={value}
              name={name}
              onChangeText={setValue}
            /> */}
          </TouchableOpacity>
          {err ? (
            <Text className="text-red-500 text-xs mt-1 pt-[1px] font-nunitoMedium">
              {err}
            </Text>
          ) : (
            <Text className=""></Text>
          )}
        </View>

        <View className="flex-1 ">
          <Text className="font-nunitoMedium text-[14px]">Birth Weight *</Text>
          <View
            className="bg-white px-2  mt-2 rounded-lg flex flex-row items-center gap-x-2"
            style={{
              padding: Platform.OS === "ios" && 7,
            }}
          >
            <TextInput
              className="flex-1"
              placeholder={`Enter`}
              placeholderTextColor={"gray"}
              keyboardType="numeric"
              value={weight || weightvalue}
              name={nameforweight}
              onChangeText={(val) => {
                setWeightvalue(val);
                setWeight(val);
              }}
            />

            {/* Weight Unit Switch */}
            <TouchableOpacity
              onPress={toggleWeightUnit}
              className="flex-row bg-gray-100 rounded-full p-1"
            >
              <View
                style={{
                  borderRadius: weightUnit === "lb" && 50,
                }}
                className={`px-3 py-1 rounded-full ${weightUnit === "lb" ? "bg-blue-500 " : "bg-transparent"}`}
              >
                <Text
                  className={`text-xs font-nunitoMedium ${weightUnit === "lb" ? "text-white" : "text-gray-600"}`}
                >
                  lb
                </Text>
              </View>
              <View
                style={{
                  borderRadius: weightUnit === "kg" && 50,
                }}
                className={`px-3 py-1 rounded-full ${weightUnit === "kg" ? "bg-blue-500 rounded-full" : "bg-transparent"}`}
              >
                <Text
                  className={`text-xs font-nunitoMedium ${weightUnit === "kg" ? "text-white" : "text-gray-600"}`}
                >
                  kg
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          {weighterr ? (
            <Text className="text-red-500 text-xs mt-1 font-nunitoMedium">
              {weighterr}
            </Text>
          ) : (
            <Text className=""></Text>
          )}
        </View>
      </View>
      <View className="m-3 flex-1 flex-row gap-x-3 items-start -mt-2">
        <View className="flex-1">
          <Text className="font-nunitoMedium text-[14px]">Height/Length *</Text>
          <View
            className="bg-white px-2 mt-2 rounded-lg flex flex-row items-center gap-x-2"
            style={{
              padding: Platform.OS === "ios" && 7,
            }}
          >
            <TextInput
              className="flex-1"
              placeholder={`Enter`}
              keyboardType="numeric"
              value={height || heightvalue}
              name={nameforheight}
              onChangeText={(val) => {
                setHeightvalue(val);
                setHeight(val);
              }}
            />

            <TouchableOpacity
              onPress={toggleHeightUnit}
              className="flex-row bg-gray-100 rounded-full p-1"
            >
              <View
                style={{
                  borderRadius: heightUnit === "ft" && 50,
                }}
                className={`px-3 py-1  ${heightUnit === "ft" ? "bg-blue-500" : "bg-transparent"}`}
              >
                <Text
                  className={`text-xs font-nunitoMedium ${heightUnit === "ft" ? "text-white" : "text-gray-600"}`}
                >
                  ft
                </Text>
              </View>
              <View
                style={{
                  borderRadius: heightUnit === "cm" && 50,
                }}
                className={`px-3 py-1  ${heightUnit === "cm" ? "bg-blue-500" : "bg-transparent"}`}
              >
                <Text
                  className={`text-xs font-nunitoMedium ${heightUnit === "cm" ? "text-white" : "text-gray-600"}`}
                >
                  cm
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          {heighterr ? (
            <Text className="text-red-500 text-xs mt-1 font-nunitoMedium">
              {heighterr}
            </Text>
          ) : (
            <Text className=""></Text>
          )}
        </View>

        <View className="flex-1">
          <Text className="font-nunitoMedium text-[14px]">
            Head Circumference *
          </Text>
          <View
            className="bg-white p-2 mt-2 rounded-lg flex flex-row items-center gap-x-2"
            style={{
              padding: Platform.OS === "ios" && 12,
            }}
          >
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
          {circumferenceerr ? (
            <Text className="text-red-500 text-xs mt-1 font-nunitoMedium">
              {circumferenceerr}
            </Text>
          ) : (
            <Text className="mt-1"></Text>
          )}
        </View>
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={closeModal}
      >
        <TouchableOpacity
          className="flex-1 bg-black/50 justify-center items-center"
          activeOpacity={1}
          onPress={closeModal}
        >
          <TouchableOpacity
            className="bg-white rounded-lg m-4 p-4 w-full max-w-sm mx-4"
            activeOpacity={1}
          >
            <Text className="text-lg font-semibold mb-4 text-center">
              Select Gender Type
            </Text>

            {GenderOptions.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleFeedingSelect(item)}
                className={`p-3 rounded-lg mb-2 ${
                  selectGender === item || value === item
                    ? "bg-third"
                    : "bg-gray-100"
                }`}
              >
                <Text
                  className={`text-center font-nunitoMedium ${
                    selectGender === item || value === item
                      ? "text-blue-600"
                      : "text-gray-700"
                  }`}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              onPress={closeModal}
              className="mt-4 p-3 bg-gray-200 rounded-lg"
            >
              <Text className="text-center font-nunitoMedium text-gray-700">
                Cancel
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
