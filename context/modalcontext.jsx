import { createContext, useCallback, useContext, useState } from "react";
import { View } from "react-native";
import CustomModal from "../components/Modals/custommodal";

const ModalContext = createContext();

export const useModal = () => useContext(ModalContext);

export const ModalContextProvider = ({ children }) => {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [des, setDesc] = useState("");
  const [event, setEvent] = useState(null);
  const [buttonName, setButtonName] = useState("");
  const [isTwoButtons, setIsTwoButtons] = useState(false);
  const [secondbuttonaction, setSecondButtonAction] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [note,setNote]=useState("")
  const ShowGlobalModal = useCallback(
    (
      showmodal,
      title,
      desc,
      event,
      buttonName,
      istwoButtons,
      secondbutton,
      isLoading,
      note
    ) => {
      console.log(
        "/././.",
        showmodal,
        title,
        desc,
        event,
        istwoButtons,
        secondbutton,
        isLoading
      );
      setShowModal(showmodal);
      setTitle(title);
      setDesc(desc);
      setEvent(() => event);
      setButtonName(buttonName);
      setIsTwoButtons(istwoButtons);
      setSecondButtonAction(() => secondbutton);
      setIsloading(isLoading);
      setNote(note)
    }
  );
  const HideGlobalModal = useCallback(() => {
    setShowModal(false);
    setTitle("");
    setDesc("");
    setEvent(null);
  });
  return (
    <ModalContext.Provider value={{ ShowGlobalModal, HideGlobalModal }}>
      {children}
      <View className="flex justify-center items-center">
        <CustomModal
          isModalVisible={showModal}
          onclose={HideGlobalModal}
          title={title}
          description={des}
          onpress={event}
          buttonName={buttonName}
          isTwoButtons={isTwoButtons}
          secondbuttonaction={secondbuttonaction}
          isLoading={isLoading}
          note={note}
        />
      </View>
    </ModalContext.Provider>
  );
};
