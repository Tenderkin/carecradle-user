import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { useToast } from "react-native-toast-notifications";

//npm i react-native-toast-notifications

let gobalToast = null;
let toastTimeout = null; // Cooldown timeout
let toastActive = false; // Guard flag

const useCustomToast = () => {
  const toast = useToast();

  gobalToast = (message, options = {}) => {
    // Prevent showing a new toast if one is active
    if (toastActive) return;

    const icons = options.icons || {
      success: <MaterialIcons name="check-circle" size={24} color="white" />,
      danger: <MaterialIcons name="dangerous" size={24} color="white" />,
      warning: <FontAwesome name="warning" size={24} color="black" />,
      normal: null, // No icon for normal
    };

    const colors = options.colors || {
      success: "#4CAF50", //green
      danger: "#F44336", //red
      warning: "#FFC107", //orange
      normal: "#333333",
    };

    // Mark toast as active
    toastActive = true;
    const duration = options.duration || 3000;

    toast.hideAll(); // Clear previous toasts

    toast.show(message, {
      type: options.type || "normal", // default to normal & "normal | success | warning | danger ",
      placement: options.placement || "bottom", //"top | bottom"
      duration: options.duration || 3000,
      animationType: options.animationType || "slide-in", //"slide-in | zoom-in"
      swipeEnabled: true,
      renderToast: ({ message }) => (
        <View
          pointerEvents="box-none"
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor:
              options.colors || colors[options.type] || colors.normal,
            padding: 10,
            marginTop: options.offsetTop || 30,
            marginBottom: options.offsetBottom || 40,
            borderRadius: 10,
            zIndex: 999,
          }}
        >
          {options.icons ||
            (icons[options.type] && (
              <View>{options.icons || icons[options.type]}</View>
            ))}
          {/* {options.logo && (
            <Image
              source={require("../assets/logo-icon.png")}
              style={{ width: 30, height: 30 }}
              contentFit="cover"
            />
          )} */}
          <Text
            style={{
              color: "white",
              fontSize: 12,
              marginLeft: 5,
              fontWeight: "400",
            }}
          >
            {message}
          </Text>
        </View>
      ),
    });

    // Reset the flag after duration
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastActive = false;
    }, duration);
  };

  return { showToast: gobalToast };
};

export { gobalToast };
export default useCustomToast;

//how to use
// const { showToast } = useCustomToast();

// showToast("Your Account Deleted successfully", {
//   type: "success",
//   colors: "#4da6ff",
//   animationType: "zoom-in",
//   icons: (
//     <AntDesign name="notification" size={24} color="black" />
//   ),
// });
// showToast("Your Account Deleted successfully", {
//   type: "warning",
// });

// gobalToast("Network error! Please check your internet connection.", {
//   type: "danger",
//   icons: <Feather name="wifi-off" size={18} color="black" />,
// });
