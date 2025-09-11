import { createContext, useCallback, useContext, useState } from "react";
import { View } from "react-native";
import ErrModal from "../components/Modals/errormodal";

// import your existing modal

const ErrModalContext = createContext();

export const ErrModalProvider = ({ children }) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");

  const showError = useCallback((errMessage) => {
    setMessage(errMessage);
    setVisible(true);
  }, []);

  const hideError = useCallback(() => {
    setVisible(false);
    setMessage("");
  }, []);

  return (
    <ErrModalContext.Provider value={{ showError, hideError }}>
      {children}
      {/* Global error modal */}
      <View className="flex justify-center items-center">
        <ErrModal isModalVisible={visible} onclose={hideError} err={message} />
      </View>
    </ErrModalContext.Provider>
  );
};

export const useErrModal = () => useContext(ErrModalContext);
