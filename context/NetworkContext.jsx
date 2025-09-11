import { NetworkErrorModal } from "@/components/Modals/NetworkModal"; // adjust path
import NetInfo from "@react-native-community/netinfo";
import React, { createContext, useContext, useEffect, useState } from "react";
import { View } from "react-native";

export const NetworkContext = createContext();
export const useNetwork = () => useContext(NetworkContext);

export const NetworkProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
      setShowModal(state.isConnected === false); // show modal if disconnected
    });

    return () => unsubscribe();
  }, []);

  function CheckNetwork() {
    setShowModal(!isConnected);
  }

  return (
    <NetworkContext.Provider
      value={{ isConnected, showModal, setShowModal, CheckNetwork }}
    >
      {children}
      {/* Render modal globally inside provider */}
      <View className="flex justify-center items-center">
        <NetworkErrorModal />
      </View>
    </NetworkContext.Provider>
  );
};
