import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";
import images from "../constants/images";

export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const options = [
    {
      title: "Welcome to Cradlewell",
      description: "Gentle Care for Your Little One",
    },
    {
      title: "Personalized Baby Care",
      description: "Track Your Baby’s Daily Care",
    },
    {
      title: "Qualified & Trained Nurses",
      description: "Caring Professionals",
    },
  ];
  const handleLast = async () => {
    await AsyncStorage.setItem("onboarded", "true");
    router.replace("/(auth)");
  };
  return (
    <ImageBackground source={images.onboard} className="flex-1 relative">
      <View className=" p-3 mx-4" style={{ marginTop: "45%" }}>
        <Text
          className="text-white font-nunitoSemiBold text-[44px]"
          style={{
            fontSize: 36,
          }}
        >
          {options[index]?.title}
        </Text>
        <Text
          className="my-4 text-white text-[24px] font-nunitoMedium"
          style={{
            fontSize: 24,
          }}
        >
          {options[index]?.description}
        </Text>
      </View>
      {options.length !== 2 && (
        <TouchableOpacity
          className="absolute"
          style={{
            top: 50,
            right: 30,
          }}
          onPress={handleLast}
        >
          <Text
            className="underline text-white text-[23px] font-nunitoMedium"
            style={{
              fontSize: 18,
            }}
          >
            Skip
          </Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity
        className="absolute bottom-14 right-10"
        style={{
          bottom: 60,
          right: 30,
        }}
        onPress={() => {
          if (index < options.length - 1) {
            setIndex(index + 1);
          } else {
            handleLast();
          }
        }}
      >
        <Feather name="arrow-right-circle" size={40} color="white" />
      </TouchableOpacity>
    </ImageBackground>
  );
}
