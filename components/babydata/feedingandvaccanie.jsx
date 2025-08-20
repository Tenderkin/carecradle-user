import { Entypo } from "@expo/vector-icons";
import { Text, TextInput, TouchableOpacity, View, Modal } from "react-native";
import { useState } from "react";

export default function FeedingandVaccine() {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedFeeding, setSelectedFeeding] = useState('');

    const feedingOptions = [
        'Mixed',
        'Breast Feeding',
        'Formula Feeding'
    ];

    const handleFeedingSelect = (feeding) => {
        setSelectedFeeding(feeding);
        setIsModalVisible(false);
    };

    const openModal = () => {
        setIsModalVisible(true);
    };

    const closeModal = () => {
        setIsModalVisible(false);
    };

    return (
        <>
            <View className="m-3 flex-1 flex-row gap-x-3 items-center">
                <View className="flex-1">
                    <Text className="font-medium text-[14px]">Feeding *</Text>
                    <TouchableOpacity
                        onPress={openModal}
                        className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2"
                    >
                        <Entypo name="chevron-down" size={24} color="black" />
                        <Text className={`${selectedFeeding ? 'text-black' : 'text-gray-500'}`}>
                            {selectedFeeding || 'Select Feeding Type'}
                        </Text>
                    </TouchableOpacity>
                </View>

                <View className="flex-1">
                    <Text className="font-medium text-[14px]">Last Vaccine *</Text>
                    <View className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2">
                        <TextInput 
                            className="flex-1" 
                            placeholder="Enter vaccine details"
                        />
                    </View>
                </View>
            </View>

            {/* Feeding Selection Modal */}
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
                            Select Feeding Type
                        </Text>
                        
                        {feedingOptions.map((feeding, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => handleFeedingSelect(feeding)}
                                className={`p-3 rounded-lg mb-2 ${
                                    selectedFeeding === feeding ? 'bg-third' : 'bg-gray-100'
                                }`}
                            >
                                <Text className={`text-center font-medium ${
                                    selectedFeeding === feeding ? 'text-blue-600' : 'text-gray-700'
                                }`}>
                                    {feeding}
                                </Text>
                            </TouchableOpacity>
                        ))}
                        
                        <TouchableOpacity
                            onPress={closeModal}
                            className="mt-4 p-3 bg-gray-200 rounded-lg"
                        >
                            <Text className="text-center font-medium text-gray-700">
                                Cancel
                            </Text>
                        </TouchableOpacity>
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>
        </>
    );
}