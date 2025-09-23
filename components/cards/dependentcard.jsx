import { Dimensions, Image, Platform, Text, View } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import images from "../../constants/images";

export default function Dependentcard({
  title = "Dependent Name",
  slot = "7:00 AM - 11:00 AM",
  days = "30 days left",
  image = images.selectdependent,
  updateslot = false,
  packagename = "Care Plus: 8 hrs",
  data,
}) {
  const { width } = Dimensions.get("window");

  console.log("datadatadatadatadata", data);

  return (
    <View
      style={{
        width: width * 0.8,
        height: width * 0.34,
        elevation: 1, // smaller shadow for Android
        shadowColor: "#000",
        // shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
      }}
      className="relative self-center bg-white rounded-md"
    >
      <Image source={image} className="w-full h-full" />
      <View
        className={`absolute top-4 left-5 ${Platform.OS === "ios" ? "gap-x-3" : "gap-x-7"} flex flex-row items-start justify-between `}
      >
        <View>
          <Text
            className="font-nunitoMedium text-[17px]"
            style={{ fontSize: RFValue(13) }}
          >
            {title}
          </Text>
          {!updateslot && <Text className="my-3">Slot: {slot} </Text>}
          {updateslot && (
            <Text
              className="my-3 font-nunitoMedium"
              style={{ fontSize: RFValue(10) }}
            >
              {packagename}-{data?.hours}hrs{" "}
            </Text>
          )}
        </View>
      </View>
      <View
        className="bg-primary p-2 rounded-full px-3 absolute top-3 right-3"
        style={{ marginLeft: 20 }}
      >
        <Text
          className="text-center text-white text-xs font-nunitoRegular"
          style={{ fontSize: RFValue(7) }}
        >
          {days}
        </Text>
      </View>
      {updateslot && (
        <Text
          className="absolute bottom-3 left-5 font-nunitoMedium"
          style={{ fontSize: RFValue(10) }}
        >
          Slot: {slot}
        </Text>
      )}
    </View>
  );
}
