import { AntDesign, Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  PanResponder,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import CalenderIcon from "../../assets/svgs/calenderIcon";
import CustomHeader from "../../components/customHeader";
import { useAuth } from "../../context/authContext";
import { useErrModal } from "../../context/errormodalcontext";
import { useModal } from "../../context/modalcontext";
import { formatNotificationDateTime } from "../../helpers/notificationtime";
import ReadMoreText from "../../helpers/ReadmeMore";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";

import {
  DeleteNotificatipnApi,
  ReadNotificationsApi,
} from "../../services/calls";
const { width: screenWidth } = Dimensions.get("window");

const OTPCard = ({ data, onDelete }) => {
  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const [isDeleting, setIsDeleting] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        // Only activate for horizontal swipes
        return (
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy) &&
          Math.abs(gestureState.dx) > 10
        );
      },
      onPanResponderGrant: () => {
        // Set initial value
        translateX.setOffset(translateX._value);
      },
      onPanResponderMove: (evt, gestureState) => {
        // Only allow right swipe (positive dx)
        if (gestureState.dx > 0) {
          translateX.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        translateX.flattenOffset();

        const { dx, vx } = gestureState;

        // Threshold for deletion (swipe right more than 120px or fast velocity)
        if (dx > 120 || vx > 0.5) {
          handleDelete();
        } else {
          // Snap back to original position
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
            tension: 120,
            friction: 8,
          }).start();
        }
      },
    })
  ).current;

  const handleDelete = () => {
    if (isDeleting) return;
    setIsDeleting(true);

    // Animate the card out
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: screenWidth, // Move completely off screen
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Call the delete API after animation completes
      onDelete(data.id);
    });
  };

  // Calculate delete background opacity based on swipe distance
  const deleteOpacity = translateX.interpolate({
    inputRange: [0, 120],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  return (
    <View className="mb-4 relative overflow-hidden rounded-lg">
      {/* Delete background */}
      <Animated.View
        className="absolute rounded-lg right-0 top-0 bottom-0 bg-red-500 justify-start items-end px-6 flex-row items-center self-start"
        style={{
          opacity: deleteOpacity,
          width: "100%",
        }}
      >
        <AntDesign name="delete" size={24} color="white" />
      </Animated.View>

      {/* Main card */}
      <Animated.View
        style={{
          transform: [{ translateX }],
          opacity,
        }}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity className="bg-white mb-3 p-3 flex flex-row items-start gap-x-3">
          <CalenderIcon />
          <View className="flex-1">
            <Text className="font-nunitoSemiBold">Nurse Check Out</Text>

            <View
              className="my-2 flex flex-row justify-between items-center "
              style={{
                justifyContent: "space-between",
              }}
            >
              <Text
                className="text-primary font-semibold font-nunitoMedium"
                // style={{
                //   fontSize: 25,
                // }}
                style={{ fontSize: RFValue(15) }}
              >
                {data?.body}
              </Text>
              <Text
                className="font-nunitoRegular"
                style={{ fontSize: RFValue(10) }}
              >
                {formatNotificationDateTime(data?.createdAt)}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const NotifyCard = ({ data, onDelete }) => {
  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const [isDeleting, setIsDeleting] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        // Only activate for horizontal swipes
        return (
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy) &&
          Math.abs(gestureState.dx) > 10
        );
      },
      onPanResponderGrant: () => {
        // Set initial value
        translateX.setOffset(translateX._value);
      },
      onPanResponderMove: (evt, gestureState) => {
        // Only allow right swipe (positive dx)
        if (gestureState.dx > 0) {
          translateX.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        translateX.flattenOffset();

        const { dx, vx } = gestureState;

        // Threshold for deletion (swipe right more than 120px or fast velocity)
        if (dx > 120 || vx > 0.5) {
          handleDelete();
        } else {
          // Snap back to original position
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
            tension: 120,
            friction: 8,
          }).start();
        }
      },
    })
  ).current;

  const handleDelete = () => {
    if (isDeleting) return;
    setIsDeleting(true);

    // Animate the card out
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: screenWidth, // Move completely off screen
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Call the delete API after animation completes
      onDelete(data.id);
    });
  };

  // Calculate delete background opacity based on swipe distance
  const deleteOpacity = translateX.interpolate({
    inputRange: [0, 120],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  return (
    <View className="mb-4 relative overflow-hidden rounded-lg">
      {/* Delete background */}
      <Animated.View
        className="absolute  rounded-lg right-0 top-0 bottom-0 bg-red-500 justify-start items-end px-6 flex-row items-center self-start"
        style={{
          opacity: deleteOpacity,
          width: "100%",
        }}
      >
        <AntDesign name="delete" size={24} color="white" />
      </Animated.View>

      {/* Main card */}
      <Animated.View
        style={{
          transform: [{ translateX }],
          opacity,
        }}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity
          className="bg-white p-3 flex flex-row items-start gap-x-3"
          disabled={isDeleting}
          activeOpacity={0.7}
          onPress={() => {
            if (data?.type === "give-review") {
              router.navigate({
                pathname: "/nursereview",
                params: { dateId: data?.dateId },
              });
            }
          }}
        >
          {/* <CalenderIcon /> */}
          <Feather name="check-circle" size={24} color="#5F47FF" />
          <View className="flex-1">
            <Text className="font-nunitoMedium mb-1">{data?.title}</Text>
            {/* <Text className="font-nunitoRegular text-[13px]">{data?.body}</Text> */}
            <ReadMoreText text={data?.body} styles={"text-[#666]"} />
            <View className="flex flex-row items-center gap-x-1 my-1 mt-2">
              <Text
                className="font-nunitoRegular"
                style={{ fontSize: RFValue(10) }}
              >
                {formatNotificationDateTime(data?.createdAt)}
              </Text>
              {!data?.read && (
                <View className="bg-primary w-2 h-2 rounded-full" />
              )}
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const EmptyNotifications = () => (
  <View className="flex-1 items-center justify-center p-6">
    <View className="bg-gray-100 w-16 h-16 rounded-full items-center justify-center mb-4">
      <Text className="text-gray-500 text-2xl font-bold">!</Text>
    </View>
    <Text className="text-gray-800 font-nunitoBold text-lg text-center">
      No Notifications
    </Text>
    <Text className="font-nunitoRegular text-gray-500 text-center mt-2">
      You don't have any notifications at the moment. We'll notify you when
      something new arrives.
    </Text>
  </View>
);

export default function Notifications() {
  const { notificationData, token, notificationRefetch } = useAuth();
  const { ShowGlobalModal } = useModal();
  const { showError } = useErrModal();

  console.log("notificationData", notificationData);

  const ReadNotification = useCustomMutation(ReadNotificationsApi, [
    "notifications",
    token,
  ]);
  useMutationEffect({
    isSuccess: ReadNotification.isSuccess,
    isError: ReadNotification.isError,
    onSuccess: async () => {
      const successData = ReadNotification;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = ReadNotification.status;
      if (successData?.status === "success" || statusCode === 200) {
        await notificationRefetch();
      }
    },
    onError: async () => {
      const errorMsg =
        ReadNotification.error?.response?.data.message ||
        "Internal server error";
      showError(errorMsg);
    },
  });

  useEffect(() => {
    async function Refectch() {
      await notificationRefetch();
      ReadNotification.mutate();
    }
    Refectch();
  }, [notificationData]);

  const Deletenotification = useCustomMutation(DeleteNotificatipnApi, [
    "notifications",
    token,
  ]);
  useMutationEffect({
    isSuccess: Deletenotification.isSuccess,
    isError: Deletenotification.isError,
    onSuccess: async () => {
      const successData = Deletenotification;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = Deletenotification.status;
      if (successData?.status === "success" || statusCode === 200) {
        ShowGlobalModal(
          true, // show modal
          "Notification Deleted", // title
          "", // description
          () => {}, // event when pressing Yes,
          "OK",
          false
        );
        await notificationRefetch();
      }
    },
    onError: async () => {
      const errorMsg =
        Deletenotification.error?.response?.data.message ||
        "Internal server error";
      showError(errorMsg);
      await notificationRefetch();
    },
  });

  // API call to delete notification
  const deleteNotification = async (notificationId) => {
    try {
      // Replace with your actual API endpoint
      Deletenotification.mutate(notificationId);
    } catch (error) {
      console.error("Delete notification error:", error);
      Alert.alert("Error", "Failed to delete notification");
    }
  };
  console.log("notificationData", notificationData);
  return (
    <View className="flex-1 bg-background">
      <CustomHeader title={"Notifications"} />
      {notificationData?.length > 0 ? (
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 10,
            // flex: 1,
          }}
        >
          <View className="m-3 rounded-lg flex-1 ">
            {notificationData.map((item, index) => {
              return item?.type === "checkoutOtp" ? (
                <OTPCard
                  key={item.id || index}
                  data={item}
                  onDelete={() => deleteNotification(item?.id)}
                />
              ) : (
                <NotifyCard
                  key={item.id || index}
                  data={item}
                  onDelete={() => deleteNotification(item?.id)}
                />
              );
            })}
          </View>
        </ScrollView>
      ) : (
        <EmptyNotifications />
      )}
    </View>
  );
}
