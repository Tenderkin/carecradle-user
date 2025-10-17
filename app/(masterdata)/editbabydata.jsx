import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomDateandAge from "../../components/babydata/dateandage";
import FeedingandVaccine from "../../components/babydata/feedingandvaccanie";
import GenderAndWeight from "../../components/babydata/genderandwiegth";
import CustomTextInput from "../../components/babydata/inputcontrol";
import UploadDocs from "../../components/babydata/uploaddocs";
import Custombutton from "../../components/custombutton";
import CustomHeader from "../../components/customHeader";
import { BabyDataValidation } from "../../constants/validations";
import { useAuth } from "../../context/authContext";
import { useModal } from "../../context/modalcontext";
import { useMutationEffect } from "../../hooks/ApiHook";
import { useCustomMutation } from "../../hooks/customMutation";
import {
  AddBabyDataApi,
  GetBabysApi,
  UpdateBabysApi,
} from "../../services/calls";

export default function EditBabyData() {
  const { babyId } = useLocalSearchParams();
  const { refetch } = useAuth();
  console.log("babyId 👼", babyId);
  const [healthStatus, setHealthStatus] = useState([]);
  const [feeding, setFeeding] = useState("");
  const [hasMedicalHistory, setHasMedicalHistory] = useState(false);
  const [medicalHistoryFiles, setMedicalHistoryFiles] = useState([]);
  const [allDocs, setAllDocs] = useState([]);
  const [birthWeightUnit, setBirthWeightUnit] = useState("kg");
  const [heightUnit, setheightUnit] = useState("ft");
  const [apiErr, setApierr] = useState("");
  const [otherStatusTag, setOtherStatusTag] = useState("");
  const { ShowGlobalModal } = useModal();

  // get baby api
  const { data: babyData } = useQuery({
    queryKey: ["getBaby", babyId],
    queryFn: () => GetBabysApi(babyId),
    enabled: !!babyId,
  });
  console.log("baby data", babyData);
  useEffect(() => {
    if (babyData?.data?.baby) {
      setHasMedicalHistory(babyData.data.baby.hasMedicalHistory);
      setFeeding(babyData.data.baby.feeding);
      setheightUnit(babyData?.data?.baby?.heightUnit);
      setBirthWeightUnit(babyData?.data?.baby?.birthWeightUnit);
      if (babyData?.data?.baby?.healthStatus?.length > 0) {
        const raw = babyData.data.baby.healthStatus;

        let parsed;

        if (raw.length === 1 && raw[0].includes(",")) {
          // case: backend sent one string with commas
          parsed = raw[0].split(",").map((s) => s.trim());
        } else {
          // case: backend already sent array of strings
          parsed = raw.map((s) => s.trim());
        }

        const unique = [...new Set(parsed)];

        const known = unique.filter((item) => healthOptions.includes(item));
        const others = unique.filter((item) => !healthOptions.includes(item));

        setHealthStatus(known);
        // if only one custom tag → store as string
        setOtherStatusTag(others.length ? others[others.length - 1] : "");
      }
      if (babyData.data.baby.medicalHistoryFiles?.length > 0) {
        setMedicalHistoryFiles(babyData.data.baby.medicalHistoryFiles);
        setAllDocs(babyData.data.baby.medicalHistoryFiles);
      } else {
        setMedicalHistoryFiles([]); // reset if none
      }
    }
  }, [babyData?.data?.baby]);

  const AddBaby = useCustomMutation(AddBabyDataApi, "allbabies");
  useMutationEffect({
    isSuccess: AddBaby.isSuccess,
    isError: AddBaby.isError,
    onSuccess: async () => {
      const successData = AddBaby;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = AddBaby.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("baby data addded");
        await refetch();
        router.back();
      }
    },
    onError: () => {
      const errorMsg =
        AddBaby.error?.response?.data?.message || "Internal server error";
      setApierr(errorMsg);
    },
  });
  const UpdateBaby = useCustomMutation(UpdateBabysApi, "allbabies");
  useMutationEffect({
    isSuccess: UpdateBaby.isSuccess,
    isError: UpdateBaby.isError,
    onSuccess: async () => {
      const successData = UpdateBaby;
      console.log("success ", successData?.data?.data?.otp);
      const statusCode = UpdateBaby.status;
      if (successData?.status === "success" || statusCode === 200) {
        console.log("baby data addded");
        // Alert.alert("updated");
        ShowGlobalModal(
          true,
          "Details Updated",
          `The baby profile has been updated successfully.`,
          () => {
            router.back();
          },
          "Ok",
          false
        );
      }
    },
    onError: () => {
      console.log("upaaaaaaaa", UpdateBaby?.error);
      const errorMsg =
        UpdateBaby.error?.response?.data?.message || "Failed to update baby!";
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
  const {
    values,
    handleChange,
    handleSubmit,
    setFieldValue,
    errors,
    resetForm,
  } = useFormik({
    initialValues: {
      name: babyData?.data?.baby?.name || "",
      dob: babyData?.data?.baby?.dob || "",
      age:
        babyData?.data?.baby?.age === undefined
          ? ""
          : String(babyData?.data?.baby?.age) || "",
      aadharNumber: babyData?.data?.baby?.aadharNumber || "",
      gender: babyData?.data?.baby?.gender || "",
      birthWeight:
        babyData?.data?.baby?.birthWeight === undefined
          ? ""
          : String(babyData?.data?.baby?.birthWeight) || "",
      height:
        babyData?.data?.baby?.height === undefined ||
        babyData?.data?.baby?.height === null
          ? ""
          : String(babyData?.data?.baby?.height) || "",
      healthCircumference:
        babyData?.data?.baby?.headCircumference === undefined ||
        babyData?.data?.baby?.headCircumference === null
          ? ""
          : String(babyData?.data?.baby?.headCircumference) || "",
      vaccine: babyData?.data?.baby?.vaccine || "",
      notes: babyData?.data?.baby?.note || "",
    },
    validationSchema: BabyDataValidation,
    enableReinitialize: true,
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
      // healthStatus.map((item, _) => formdata.append("healthStatus", item));
      formdata.append("healthStatus", healthStatus);
      formdata.append("hasMedicalHistory", hasMedicalHistory);
      formdata.append("note", values.notes);
      formdata.append("aadharNumber", values.aadharNumber);
      {
        babyId
          ? formdata.append("medicalHistoryFiles", medicalHistoryFiles)
          : medicalHistoryFiles.forEach((file) => {
              formdata.append("medicalHistoryFiles", {
                uri: file,
                name: file.split("/").pop(),
                type: "image/jpeg", // or "application/pdf" dynamically
              });
            });
      }
      formdata.append("birthWeightUnit", birthWeightUnit);
      // formdata.append("heightUnit", heightUnit);
      // formdata.append("headCircumferenceUnit", "cm");
      console.log("baby data sendin g to backend", medicalHistoryFiles);
      if (babyId) {
        UpdateBaby.mutate({
          id: babyId,
          data: formdata, // 👈 your update payload
        });
      } else {
        AddBaby.mutate(formdata);
      }
      // router.back();
    },
  });
  console.log("formik errros", errors?.dob, values?.dob, values?.age, errors);
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: "#f8f8ff" }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1, // allow scrolling when content expands
            paddingBottom: 10, // spacing at bottom
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <CustomHeader
            title={babyId ? "Update Baby Details" : "Add Baby Details"}
          />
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
              imp={false}
              maxLength={12}
              keyBaordType="numeric"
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
              heightUnitValue={heightUnit}
              weightUnitValue={birthWeightUnit}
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
            <Text className="font-nunitoMedium px-4 mb-3">Health Status *</Text>
            <View className="flex flex-row flex-wrap gap-3 px-4 ">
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
                  className={`p-3 rounded-full mb-2 ${
                    healthStatus.includes(option)
                      ? "bg-primary"
                      : "bg-[#ECEEFF]"
                  }`}
                >
                  <Text
                    className={`text-center  ${
                      healthStatus.includes(option)
                        ? "text-white"
                        : "text-[#252525]"
                    } font-nunitoMedium`}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {healthStatus.includes("Other+") && (
              <CustomTextInput
                placeholder="Enter other health status"
                multiline={true}
                value={otherStatusTag}
                onChangeText={(text) => {
                  setOtherStatusTag(text);

                  setHealthStatus((prev) => {
                    // add text only if not empty and not already included
                    if (text && !prev.includes(text)) {
                      return [...prev, text];
                    }
                    return prev;
                  });
                }}
              />
            )}
            <UploadDocs
              hasMedicalHistory={hasMedicalHistory}
              setHasMedicalHistory={setHasMedicalHistory}
              medicalHistoryFiles={medicalHistoryFiles}
              setMedicalHistoryFiles={setMedicalHistoryFiles}
              allDocs={allDocs}
              setAllDocs={setAllDocs}
            />
            <CustomTextInput
              label={"Notes"}
              imp={false}
              placeholder="Enter notes"
              multiline={true}
              value={values.notes}
              name="notes"
              onChangeText={(txt) => setFieldValue("notes", txt)}
            />
            {apiErr && (
              <Text className="text-center text-red-500 font-nunitoMedium ">
                {apiErr}
              </Text>
            )}
            <View className="flex flex-row items-center gap-x-3 justify-center mx-4 mt-7">
              <TouchableOpacity
                className="border border-[#5F47FF] rounded-lg p-3 flex-1"
                onPress={() => {
                  if (!babyId) {
                    setMedicalHistoryFiles([]);
                    setFeeding("");
                    setHealthStatus([]);
                    setOtherStatusTag("");
                    setApierr("");
                    resetForm();
                  } else {
                    router.back();
                  }
                }}
              >
                <Text className="text-[#5F47FF] text-center">
                  {babyId ? "Cancel" : "Clear"}
                </Text>
              </TouchableOpacity>
              <Custombutton
                label={
                  AddBaby.isPending || UpdateBaby.isPending ? (
                    <View
                      className="self-center"
                      style={{
                        alignSelf: "center",
                      }}
                    >
                      <ActivityIndicator
                        color={"#ffff"}
                        className="self-center"
                      />
                    </View>
                  ) : babyId ? (
                    "Update"
                  ) : (
                    "Submit"
                  )
                }
                onPress={handleSubmit}
                buttonstyles={"flex-1"}
                textstyle={"text-white"}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
