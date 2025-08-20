import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import GenderIcon from "../../assets/svgs/gender";

export default function GenderAndWeight() {
    const [weightUnit, setWeightUnit] = useState('kg'); // 'kg' or 'lb'
    const [heightUnit, setHeightUnit] = useState('ft'); // 'cm' or 'in'

    const toggleWeightUnit = () => {
        setWeightUnit(weightUnit === 'kg' ? 'lb' : 'kg');
    };
    const toggleHeightUnit = () => {
        setHeightUnit(heightUnit === 'ft' ? 'cm' : 'ft');
    };

    return (
        <View>

            <View className="m-3 flex-1 flex-row gap-x-3 items-center">
                <View className="flex-1">
                    <Text className="font-medium text-[14px]">Gender *</Text>
                    <View className="bg-white p-4 mt-2 rounded-lg flex flex-row items-center gap-x-2">
                        <GenderIcon />
                        <TextInput
                            className="flex-1"
                            placeholder="Select"
                        />
                    </View>
                </View>

                <View className="flex-1">
                    <Text className="font-medium text-[14px]">Birth Weight *</Text>
                    <View className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2">
                        <TextInput
                            className="flex-1"
                            placeholder={`Enter `}
                            keyboardType="numeric"
                        />

                        {/* Weight Unit Switch */}
                        <TouchableOpacity
                            onPress={toggleWeightUnit}
                            className="flex-row bg-gray-100 rounded-full p-1"
                        >
                            <View className={`px-3 py-1 rounded-full ${weightUnit === 'lb' ? 'bg-blue-500 rounded-full' : 'bg-transparent'}`}>
                                <Text className={`text-xs font-medium ${weightUnit === 'lb' ? 'text-white' : 'text-gray-600'}`}>
                                    lb
                                </Text>
                            </View>
                            <View className={`px-3 py-1 rounded-full ${weightUnit === 'kg' ? 'bg-blue-500 rounded-full' : 'bg-transparent'}`}>
                                <Text className={`text-xs font-medium ${weightUnit === 'kg' ? 'text-white' : 'text-gray-600'}`}>
                                    kg
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <View className="m-3 flex-1 flex-row gap-x-3 items-center">
                <View className="flex-1">
                    <Text className="font-medium text-[14px]">Height/Length *</Text>
                    <View className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2">
                        <TextInput
                            className="flex-1"
                            placeholder={`Enter`}
                            keyboardType="numeric"
                        />

                        <TouchableOpacity
                            onPress={toggleHeightUnit}
                            className="flex-row bg-gray-100 rounded-full p-1"
                        >
                            <View className={`px-3 py-1 rounded-full ${heightUnit === 'ft' ? 'bg-blue-500' : 'bg-transparent'}`}>
                                <Text className={`text-xs font-medium ${heightUnit === 'ft' ? 'text-white' : 'text-gray-600'}`}>
                                    ft
                                </Text>
                            </View>
                            <View className={`px-3 py-1 rounded-full ${heightUnit === 'cm' ? 'bg-blue-500' : 'bg-transparent'}`}>
                                <Text className={`text-xs font-medium ${heightUnit === 'cm' ? 'text-white' : 'text-gray-600'}`}>
                                    cm
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                <View className="flex-1">
                    <Text className="font-medium text-[14px]">Head Circumference *</Text>
                    <View className="bg-white p-4 mt-2 rounded-lg flex flex-row items-center gap-x-2">
                        <TextInput
                            className="flex-1"
                            placeholder="Enter "
                        />
                        <Text className="text-gray-500">cm</Text>
                    </View>
                </View>
            </View>
        </View>

    );
}