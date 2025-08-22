import { Text, TouchableOpacity, View } from "react-native";
import CalenderIcon from "../../assets/svgs/calenderIcon";
import CustomHeader from "../../components/customHeader";
const OTPCard = () => {
  return (
    <TouchableOpacity className="bg-white mb-3 p-3 flex flex-row items-start gap-x-3">
      <CalenderIcon />
      <View className="flex-1">
        <Text>Nurse Check In</Text>
        <View
          className="my-2 flex flex-row justify-between items-center flex-1"
          style={{
            justifyContent: "space-between",
          }}
        >
          <Text
            className="text-primary font-semibold "
            style={{
              fontSize: 25,
            }}
          >
            4 5 5 4
          </Text>

          <Text className="">10:54am</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
const NotifyCard = () => {
  return (
    <TouchableOpacity className="bg-white p-3 flex flex-row items-start gap-x-3">
      <CalenderIcon />
      <View className="flex-1">
        <Text>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quasi sunt
          nihil neque eligendi
        </Text>
        <View className="flex flex-row items-center gap-x-1 my-1 mt-2">
          <Text className="">10:54am</Text>
          <View className="bg-primary  w-2 h-2 rounded-full" />
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default function Notifications() {
  return (
    <View className="flex-1 bg-background ">
      <CustomHeader title={"Notification"} />
      <View className="m-3 rounded-lg">
        <OTPCard />
        <NotifyCard />
      </View>
    </View>
  );
}
