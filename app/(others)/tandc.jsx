import { Text, View } from "react-native";
import CustomHeader from "../../components/customHeader";
import { useAuth } from "../../context/authContext";
export default function Tandc() {
  const { settingsData } = useAuth();
  return (
    <View className="flex-1 bg-background  ">
      <CustomHeader title={"Terms & Conditions"} />
      <View className="m-3 p-3">
        <Text>{settingsData?.termsAndConditions}</Text>
      </View>
    </View>
  );
}
