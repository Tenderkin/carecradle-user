import { useFormik } from "formik";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import CustomDateandAge from "../../components/babydata/dateandage";
import FeedingandVaccine from "../../components/babydata/feedingandvaccanie";
import GenderAndWeight from "../../components/babydata/genderandwiegth";
import CustomTextInput from "../../components/babydata/inputcontrol";
import UploadDocs from "../../components/babydata/uploaddocs";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import { BabyDataValidation } from "../../constants/validations";

export default function EditBabyData() {
  const [healthStatus, setHealthStatus] = useState("");
  const [feeding, setFeeding] = useState("");

  const healthOptions = [
    "Full-term healthy baby",
    "Preterm healthy baby",
    "Low birth weight baby",
    "Normal birth weight baby",
    "Preterm baby",
    "Other+",
  ];
  const { values, handleChange, handleSubmit, setFieldValue, errors } =
    useFormik({
      initialValues: {
        name: "",
        dob: "",
        age: "",
        aadharNumber: "",
        gender: "",
        birthWeight: "",
        height: "",
        healthCircumference: "",
        vaccine: "",
        notes: "",
      },
      validationSchema: BabyDataValidation,

      onSubmit: (values) => {
        console.log("presweed");
        console.log(errors);
        console.log(values);
      },
    });
  console.log("formik errros", errors);
  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 100 }}
      className="flex-1 bg-background"
    >
      <CustomHeader title={"Edit Baby Details"} />
      <View className="mt-3">
        <CustomTextInput
          placeholder="Enter dependent name"
          label={"Name"}
          value={values.name}
          name="name"
          onChangeText={(txt) => setFieldValue("name", txt)}
          err={errors.name}
        />

        <CustomDateandAge
          namefordate="dob"
          date={values.dob}
          setDate={(date) => setFieldValue("dob", date)}
          err={errors.dob}
          nameforage="age"
          agevalue={values.age}
          setAgevalue={(age) => setFieldValue("age", age)}
          ageerr={errors.age}
        />

        <CustomTextInput
          placeholder="eg: 4512 4521 4512"
          label="Aadhar Number"
          value={values.aadharNumber}
          name="aadharNumber"
          onChangeText={(txt) => setFieldValue("aadharNumber", txt)}
          err={errors.aadharNumber}
        />
        <GenderAndWeight
          name="gender"
          value={values.gender}
          setValue={(gender) => setFieldValue("gender", gender)}
          err={errors.gender}
          nameforweight="birthWeight"
          weightvalue={values.birthWeight}
          setWeightvalue={(weight) => setFieldValue("birthWeight", weight)}
          weighterr={errors.birthWeight}
          nameforheight="height"
          heightvalue={values.height}
          setHeightvalue={(height) => setFieldValue("height", height)}
          heighterr={errors.height}
          nameforcircumference="healthCircumference"
          circumferencevalue={values.healthCircumference}
          setCircumferencevalue={(circumference) =>
            setFieldValue("healthCircumference", circumference)
          }
          circumferenceerr={errors.healthCircumference}
        />
        <FeedingandVaccine
          name="feeding"
          value={feeding}
          setValue={(feeding) => setFeeding(feeding)}
          err={!feeding && "Feeding is required"}
          nameforvaccine="vaccine"
          vaccinevalue={values.vaccine}
          setVaccinevalue={(vaccine) => setFieldValue("vaccine", vaccine)}
          vaccineerr={errors.vaccine}
        />
        {/*heath status*/}
        <Text className="font-interMedium px-4 my-3">Health Status *</Text>
        <View className="flex flex-row flex-wrap gap-3 px-4">
          {healthOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setHealthStatus(option)}
              className={`p-3 rounded-full mb-2 ${healthStatus === option ? "bg-primary" : "bg-[#ECEEFF]"}`}
            >
              <Text
                className={`text-center  ${healthStatus === option ? "text-white" : "text-[#252525]"}`}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {healthStatus === "Other+" && (
          <CustomTextInput
            placeholder="Enter other health status"
            multiline={true}
          />
        )}
        <UploadDocs />
        <CustomTextInput
          label={"Notes"}
          imp={false}
          placeholder=""
          multiline={true}
          value={values.notes}
          name="notes"
          onChangeText={(txt) => setFieldValue("notes", txt)}
        />
        <View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
          <TouchableOpacity className="border border-[#5F47FF] rounded-lg p-3 flex-1">
            <Text className="text-[#5F47FF] text-center">Cancel</Text>
          </TouchableOpacity>
          <Custombutton
            label={"Submit"}
            onPress={handleSubmit}
            buttonstyles={"flex-1"}
            textstyle={"font-bold text-white"}
          />
        </View>
      </View>
    </ScrollView>
  );
}
