import { useFormik } from "formik";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CustomDateandAge from "../../components/babydata/dateandage";
import FeedingandVaccine from "../../components/babydata/feedingandvaccanie";
import GenderAndWeight from "../../components/babydata/genderandwiegth";
import CustomTextInput from "../../components/babydata/inputcontrol";
import UploadDocs from "../../components/babydata/uploaddocs";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import { BabyDataValidation } from "../../constants/validations";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import { AddBabyDataApi } from "../../services/calls";

export default function EditBabyData() {
  const [healthStatus, setHealthStatus] = useState([]);
  const [feeding, setFeeding] = useState("");
  const [hasMedicalHistory, setHasMedicalHistory] = useState(false);
  const [medicalHistoryFiles, setMedicalHistoryFiles] = useState([]);
  const [allDocs, setAllDocs] = useState([]);
  const [birthWeightUnit, setBirthWeightUnit] = useState("kg");
  const [heightUnit, setheightUnit] = useState("ft");
  const [apiErr, setApierr] = useState("");
  const AddBaby = useCustomMutation(AddBabyDataApi);
  useMutationEffect({
    isSuccess: AddBaby.isSuccess,
    isError: AddBaby.isError,
    onSuccess: async () => {
      const successData = AddBaby;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = AddBaby.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("baby data addded");
      }
    },
    onError: () => {
      const errorMsg =
        AddBaby.error?.response?.data?.message || "Failed to add user!";
      setApierr(errorMsg);
    },
  });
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
        if (healthStatus.length === 0) {
          setApierr("Health Status is required");
          return;
        }
        setApierr("");
        const formdata = new FormData();
        formdata.append("name", values.name);
        formdata.append("dob", values.dob);
        formdata.append("age", values.age);
        formdata.append("gender", values.gender);
        formdata.append("birthWeight", values.birthWeight);
        formdata.append("height", values.height);
        formdata.append("headCircumference", values.healthCircumference);
        formdata.append("feeding", feeding);
        formdata.append("vaccine", values.vaccine);
        healthStatus.map((item, _) => formdata.append("healthStatus", item));
        formdata.append("hasMedicalHistory", hasMedicalHistory);
        formdata.append("note", values.notes);
        formdata.append("aadharNumber", values.aadharNumber);
        formdata.append("medicalHistoryFiles", medicalHistoryFiles);
        formdata.append("birthWeightUnit", birthWeightUnit);
        formdata.append("heightUnit", heightUnit);
        formdata.append("headCircumferenceUnit", "cm");
        console.log(
          "baby data sendin g to backend",
          healthStatus,
          typeof healthStatus
        );
        AddBaby.mutate(formdata);
      },
    });
  // console.log("formik errros", errors);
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
          setBirthWeightUnit={setBirthWeightUnit}
          setheightUnit={setheightUnit}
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
              onPress={() => {
                setApierr("");
                setHealthStatus(
                  (prev) =>
                    prev.includes(option)
                      ? prev.filter((item) => item !== option) // deselect
                      : [...prev, option] // select
                );
              }}
              className={`p-3 rounded-full mb-2 ${healthStatus.includes(option) ? "bg-primary" : "bg-[#ECEEFF]"}`}
            >
              <Text
                className={`text-center  ${healthStatus.includes(option) ? "text-white" : "text-[#252525]"}`}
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
        <UploadDocs
          setHasMedicalHistory={setHasMedicalHistory}
          medicalHistoryFiles={medicalHistoryFiles}
          setMedicalHistoryFiles={setMedicalHistoryFiles}
          allDocs={allDocs}
          setAllDocs={setAllDocs}
        />
        <CustomTextInput
          label={"Notes"}
          imp={false}
          placeholder=""
          multiline={true}
          value={values.notes}
          name="notes"
          onChangeText={(txt) => setFieldValue("notes", txt)}
        />
        {apiErr && <Text className="text-center text-red-500 ">{apiErr}</Text>}
        <View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
          <TouchableOpacity className="border border-[#5F47FF] rounded-lg p-3 flex-1">
            <Text className="text-[#5F47FF] text-center">Cancel</Text>
          </TouchableOpacity>
          <Custombutton
            label={
              AddBaby.isPending ? (
                <ActivityIndicator color={"#ffff"} />
              ) : (
                "Submit"
              )
            }
            onPress={handleSubmit}
            buttonstyles={"flex-1"}
            textstyle={"font-bold text-white"}
          />
        </View>
      </View>
    </ScrollView>
  );
}
