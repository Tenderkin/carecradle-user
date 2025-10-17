import { Entypo } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function FeedingandVaccine({
  name,
  value,
  setValue,
  err,
  nameforvaccine,
  vaccinevalue,
  setVaccinevalue,
  vaccineerr,
}) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedFeeding, setSelectedFeeding] = useState("");

  useEffect(() => {
    setSelectedFeeding(value === "Breastfeeding" ? "Breast Feeding" : value);
  }, [value]);

  const feedingOptions = ["Mixed", "Breast Feeding", "Formula"];

  const handleFeedingSelect = (feeding) => {
    let value = "";
    if (feeding === "Breast Feeding") {
      setValue("Breastfeeding");
    } else {
      setValue(feeding);
    }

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
      <View className="m-3 flex-1 flex-row gap-x-3 items-start  -mt-1">
        <View className="flex-1">
          <Text className="font-nunitoMedium text-[14px]">Feeding *</Text>
          <TouchableOpacity
            onPress={openModal}
            className="bg-white p-3 mt-2 rounded-lg flex flex-row items-center gap-x-2"
          >
            <Entypo name="chevron-down" size={24} color="black" />
            <Text
              className={`${selectedFeeding ? "text-black" : "text-gray-500"} font-nunitoMedium`}
            >
              {selectedFeeding || "Select Feeding "}
            </Text>
          </TouchableOpacity>
          {err && (
            <Text className="text-red-500 text-xs mt-1 font-nunitoMedium">
              {err}
            </Text>
          )}
        </View>

        <View className="flex-1">
          <Text className="font-nunitoMedium text-[14px]">Last Vaccine </Text>
          <View
            className="bg-white  mt-2 rounded-lg flex flex-row items-center gap-x-2"
            style={{
              padding: Platform.OS === "ios" ? 13 : 3,
            }}
          >
            <TextInput
              className="flex-1"
              placeholder="Enter vaccine details"
              value={vaccinevalue}
              name={nameforvaccine}
              onChangeText={setVaccinevalue}
            />
          </View>
          <Text className="text-xs pt-1 font-nunitoRegular">
            * Enter vachine name with date
          </Text>
          {vaccineerr ? (
            <Text className="text-red-500 text-xs mt-1 font-nunitoMedium">
              {vaccineerr}
            </Text>
          ) : (
            <Text className=""></Text>
          )}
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
                  selectedFeeding === feeding ? "bg-third" : "bg-gray-100"
                }`}
              >
                <Text
                  className={`text-center font-nunitoMedium ${
                    selectedFeeding === feeding
                      ? "text-blue-600"
                      : "text-gray-700"
                  }`}
                >
                  {feeding}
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
    </>
  );
}
