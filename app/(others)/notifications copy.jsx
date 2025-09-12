import { Text, TouchableOpacity, View } from "react-native";
import CalenderIcon from "../../assets/svgs/calenderIcon";
import CustomHeader from "../../components/customHeader";
import { useAuth } from "../../context/authContext";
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
const NotifyCard = ({ data }) => {
  return (
    <TouchableOpacity className="bg-white p-3 flex flex-row items-start gap-x-3 mb-4">
      <CalenderIcon />
      <View className="flex-1">
        <Text className="font-nunitoMedium mb-1">{data?.title}</Text>
        <Text className="font-nunitoRegular text-[13px]">{data?.body}</Text>
        <View className="flex flex-row items-center gap-x-1 my-1 mt-2">
          <Text className="">
            {formatNotificationDateTime(data?.createdAt)}
          </Text>
          <View className="bg-primary  w-2 h-2 rounded-full" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

function formatNotificationDateTime(value) {
  const now = new Date();
  const receivedTime = new Date(value);
  const timeDiff = now - receivedTime;

  const minutes = Math.floor(timeDiff / (60 * 1000));
  const hours = Math.floor(timeDiff / (60 * 60 * 1000));

  const isToday = now.toDateString() === receivedTime.toDateString();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = yesterday.toDateString() === receivedTime.toDateString();

  const timeOnlyOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  const fullDateOptions = {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  // 🔤 English texts only
  const texts = {
    justNow: "Just now",
    minuteAgo: (m) => `${m} minute${m !== 1 ? "s" : ""} ago`,
    hourAgo: (h) => `${h} hour${h !== 1 ? "s" : ""} ago`,
    yesterdayAt: (time) => `Yesterday at ${time}`,
  };

  if (isToday) {
    if (minutes < 1) {
      return texts.justNow;
    } else if (minutes < 60) {
      return texts.minuteAgo(minutes);
    } else {
      return texts.hourAgo(hours);
    }
  } else if (isYesterday) {
    return texts.yesterdayAt(
      receivedTime.toLocaleTimeString(undefined, timeOnlyOptions)
    );
  } else {
    return receivedTime.toLocaleString(undefined, fullDateOptions);
  }
}

const EmptyNotifications = () => (
  <View className="flex-1 items-center justify-center p-6">
    <View className="bg-gray-100 w-16 h-16 rounded-full items-center justify-center mb-4">
      <Text className="text-gray-500 text-2xl font-bold">!</Text>
    </View>
    <Text className="text-gray-800 font-bold text-lg text-center">
      No Notifications
    </Text>
    <Text className="text-gray-500 text-center mt-2">
      You don't have any notifications at the moment. We'll notify you when
      something new arrives.
    </Text>
  </View>
);
export default function Notifications() {
  const { notificationData } = useAuth();
  console.log("notificationData", notificationData);
  return (
    <View className="flex-1 bg-background ">
      <CustomHeader title={"Notification"} />
      <View className="m-3 rounded-lg flex-1">
        {/* <OTPCard /> */}
        {notificationData?.length > 0 ? (
          notificationData.map((item, index) => {
            return <NotifyCard key={index} data={item} />;
          })
        ) : (
          <EmptyNotifications />
        )}
      </View>
    </View>
  );
}
