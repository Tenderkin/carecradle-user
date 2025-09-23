import { ActivityIndicator, Modal, Pressable, View } from "react-native";

const SpinnerModal = ({ loadingModalVisible }) => {
  return (
    <Modal transparent animationType="fade" visible={loadingModalVisible}>
      {/* Backdrop that closes the modal */}
      <Pressable
        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        className="flex-1 justify-center"
      >
        <View>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      </Pressable>
    </Modal>
  );
};

export default SpinnerModal;
