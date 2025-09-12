import { AntDesign } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Linking, Text, TouchableOpacity, View } from "react-native";
import CustomHeader from "../../components/customHeader";
import { NeedHelpsApi } from "../../services/calls";
export default function Customersupport() {
  const { data } = useQuery({
    queryKey: ["needhelp"],
    queryFn: NeedHelpsApi,
  });

  const [info, setInfo] = useState([
    {
      name: "Contact support",
      value: "+91 2121212120",
      available: "Available 24/7",
    },
    {
      name: "Email support",
      value: "support@cradlewell.com",
      available: "Response within 2 hours",
    },
    {
      name: "Emergency Hotline",
      value: "+91 2121212121",
      available: "For urgent medical assistance",
    },
  ]);
  useEffect(() => {
    setInfo([
      {
        name: "Contact support",
        value: data?.data?.contactSupport,
        available: "Available 24/7",
      },
      {
        name: "Email support",
        value: data?.data?.emailSupport,
        available: "Response within 2 hours",
      },
      {
        name: "Emergency Hotline",
        value: data?.data?.emergencyHotline,
        available: "For urgent medical assistance",
      },
    ]);
  }, [data]);
  return (
    <View className="flex-1 bg-background">
      <CustomHeader title={"Customer Support"} />
      <View className="self-center mt-10">
        <View
          className="bg-primary  rounded-full"
          style={{
            padding: 15,
          }}
        >
          <AntDesign name="message1" size={25} color="white" />
        </View>
      </View>
      <Text className="font-nunitoMedium text-[16px] text-center my-2">
        Need Help?
      </Text>

      <View
        className="bg-[#ECEEFF] p-4 mx-5 rounded-lg"
        style={{
          marginHorizontal: 10,
          marginTop: 16,
        }}
      >
        {info.length > 0 &&
          info.map((item, index) => {
            return (
              <TouchableOpacity
                className="bg-white p-3 mb-4 rounded-lg"
                key={index}
                onPress={() => {
                  if (index === 0 || index === 2) {
                    // Phone number
                    Linking.openURL(`tel:${item.value}`);
                  } else {
                    // Email
                    Linking.openURL(`mailto:${item.value}`);
                  }
                }}
              >
                <Text className="text-[16px] font-nunitoMedium">
                  {item.name}
                </Text>
                <Text className="my-1 text-primary font-nunitoMedium">
                  {item.value}
                </Text>
                <Text className="text-[#5D5D5D] font-nunitoMedium">
                  {item.available}
                </Text>
              </TouchableOpacity>
            );
          })}
      </View>
    </View>
  );
}
