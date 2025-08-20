import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import CustomHeader from "../../components/customHeader";
import CustomTextInput from "../../components/babydata/inputcontrol";
import CustomDateandAge from "../../components/babydata/dateandage";
import GenderAndWeight from "../../components/babydata/genderandwiegth";
import FeedingandVaccine from "../../components/babydata/feedingandvaccanie";
import { useState } from "react";
import UploadDocs from "../../components/babydata/uploaddocs";
import Custombutton from "../../components/custombutton";

export default function EditBabyData() {
  const [healthStatus, setHealthStatus] = useState('');
  const healthOptions = [
    'Full-term healthy baby',
    'Preterm healthy baby',
    'Low birth weight baby',
    'Normal birth weight baby',
    "Preterm baby",
    "Other+"
  ];
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 100 }} className="flex-1 bg-background">
      <CustomHeader title={"Edit Baby Details"} />
      <View className="mt-3">
        <CustomTextInput placeholder="Enter dependent name" label={"Name"} />
        <CustomDateandAge />
        <CustomTextInput placeholder="eg: 4512 4521 4512" label="Aadhar Number" />
        <GenderAndWeight />
        <FeedingandVaccine />
        {/*heath status*/}
        <Text className="font-medium px-4 my-3">Health Status *</Text>
        <View className="flex flex-row flex-wrap gap-3 px-4">
          {
            healthOptions.map((option, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setHealthStatus(option)}
                className={`p-3 rounded-full mb-2 ${healthStatus === option ? 'bg-primary' : 'bg-[#ECEEFF]'}`}
              >
                <Text className={`text-center  ${healthStatus === option ? 'text-white' : 'text-[#252525]'}`}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))
          }
        </View>
        {
          healthStatus === "Other+" && (
            <CustomTextInput
              placeholder="Enter other health status"
              multiline={true}
            />
          )
        }
        <UploadDocs />
        <CustomTextInput
          label={"Notes"}
          imp={false}
          placeholder=""
          multiline={true}
        />
<View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
            <TouchableOpacity className="border border-[#5F47FF] rounded-lg p-3 flex-1">
              <Text className="text-[#5F47FF] text-center">Cancel</Text>
            </TouchableOpacity>
            <Custombutton
              label={"Submit"}
              buttonstyles={"flex-1"}
              textstyle={"font-bold text-white"}
            />
          </View>
      </View>
    </ScrollView>
  );
}