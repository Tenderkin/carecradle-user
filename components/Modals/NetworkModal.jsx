import { MaterialIcons } from "@expo/vector-icons";
import { useEffect } from "react";
import { Modal, Text, View } from "react-native";
import { useNetwork } from "../../context/NetworkContext";

export const NetworkErrorModal = ({ method }) => {
  const { showModal, setShowModal, isConnected, CheckNetwork } = useNetwork();
  console.log("show modal for network", showModal);
  useEffect(() => {
    if (isConnected) {
      setShowModal(false);
    }
  }, [isConnected]);

  const handleRetry = async () => {
    setShowModal(false);
    if (method) {
      await method();
    }
    await CheckNetwork();
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={showModal}
      onRequestClose={handleRetry}
    >
      <View
        className="flex-1 bg-black/50 justify-center items-center p-4"
        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      >
        <View className="bg-white rounded-2xl p-6 w-[90%] max-w-sm items-center">
          <MaterialIcons name="signal-wifi-off" size={64} color="#EF4444" />

          <Text className="text-xl font-bold text-gray-800 mt-4 text-center">
            No Internet Connection
          </Text>

          <Text className="text-gray-600 text-center mt-2 mb-6">
            Please check your internet connection and try again.
          </Text>
        </View>
      </View>
    </Modal>
  );
};
