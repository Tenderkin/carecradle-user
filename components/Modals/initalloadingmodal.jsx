import { useEffect, useState } from "react";
import {
  Dimensions,
  Modal,
  Pressable,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { CircleSnail } from "react-native-progress";
import LoadingIcon from "../../assets/svgs/loading1";
import { useSubContext } from "../../context/subscriptioncontext";

const LoadingModal = ({ setShowReminderModal }) => {
  const { width } = Dimensions.get("window");
  const [loadingModalVisible, setIsLoadingModalVisible] = useState(true);
  const { appLoaded, StoreAppLoaded } = useSubContext();

  useEffect(() => {
    if (appLoaded) {
      setIsLoadingModalVisible(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoadingModalVisible(false);
      setShowReminderModal(true);
      await StoreAppLoaded();
    }, 2000);

    return () => clearTimeout(timer);
  }, [appLoaded]);

  return (
    <Modal transparent animationType="fade" visible={loadingModalVisible}>
      {/* Backdrop that closes the modal */}
      <Pressable
        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        className="flex-1 justify-center"
      >
        {/* Catch taps inside modal to prevent closing */}
        <TouchableWithoutFeedback>
          <View
            style={{ height: 180, marginHorizontal: 16 }}
            className="bg-white flex justify-center items-center rounded-xl"
          >
            <View
              style={{
                position: "relative",
                backgroundColor: "#6388FF",
                borderRadius: 999,
                padding: 10,
              }}
              className="self-center"
            >
              {/* <Image
                style={{
                  height: width * 0.175,
                  width: width * 0.175,
                }}
                contentFit="contain"
                source={images.loading1}
              /> */}
              <LoadingIcon />
            </View>
            {/* <ActivityIndicator style={{ height: 10 }} className='absolute' color={'#5F47FF'} size={116} /> */}
            <CircleSnail
              className="absolute"
              thickness={5}
              size={width * 0.3}
              color={"#5F47FF"}
            />
          </View>
        </TouchableWithoutFeedback>
      </Pressable>
    </Modal>
  );
};

export default LoadingModal;
