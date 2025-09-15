import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function ErrModal({ isModalVisible, onclose, err }) {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isModalVisible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isModalVisible]);

  const modalTransform = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [50, 0],
  });

  const modalScale = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1],
  });

  return (
    <Modal
      visible={isModalVisible}
      transparent={true}
      animationType="none"
      onRequestClose={onclose}
    >
      <Animated.View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(0,0,0,0.6)",
          opacity: fadeAnim,
        }}
      >
        <Animated.View
          style={{
            backgroundColor: "white",
            marginHorizontal: 20,
            borderRadius: 20,
            padding: 24,
            minWidth: width * 0.8,
            maxWidth: width * 0.9,
            transform: [{ translateY: modalTransform }, { scale: modalScale }],
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 10,
            },
            shadowOpacity: 0.25,
            shadowRadius: 20,
            elevation: 20,
          }}
        >
          {/* Error Icon */}
          <View
            style={{
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <View
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: "#FEF2F2",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: "#FCA5A5",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "#DC2626",
                    fontSize: 20,
                    fontWeight: "bold",
                    fontFamily: "nunitoMedium",
                  }}
                >
                  !
                </Text>
              </View>
            </View>

            {/* <Text
              style={{
                fontSize: 20,
                fontWeight: "600",
                color: "#1F2937",
                marginBottom: 8,
              }}
            >
              Oops!
            </Text> */}
          </View>

          {/* Error Message */}
          <View
            style={{
              backgroundColor: "#F9FAFB",
              borderRadius: 12,
              padding: 16,
              marginBottom: 24,
              borderLeftWidth: 4,
              borderLeftColor: "#EF4444",
            }}
          >
            <Text
              style={{
                color: "#374151",
                fontSize: 15,
                lineHeight: 22,
                textAlign: "center",
              }}
            >
              {err}
            </Text>
          </View>

          {/* Action Button */}
          <TouchableOpacity
            onPress={() => onclose()}
            style={{
              backgroundColor: "#EF4444",
              paddingVertical: 14,
              paddingHorizontal: 32,
              borderRadius: 12,
              alignItems: "center",
              shadowColor: "#EF4444",
              shadowOffset: {
                width: 0,
                height: 4,
              },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }}
            activeOpacity={0.8}
          >
            <Text
              style={{
                color: "white",
                fontSize: 16,
                fontWeight: "600",
                letterSpacing: 0.5,
              }}
            >
              Got it
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
