import * as yup from "yup";

//sign in yup

export const LoginInYup = yup.object({
  phoneNumber: yup
    .string()
    .test(
      "valid-start",
      "Phone number must start with 6, 7, 8, or 9",
      (value) => {
        if (!value) return false;
        return /^[6-9]/.test(value);
      }
    )
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Phone number must be a 10-digit number"),
});

export const VerifyOtp = yup.object({
  otp: yup
    .string()
    .required("OTP is required") // Required field
    .matches(/^\d{4}$/, "OTP must be exactly 4 digits"),
});

export const KYCValidation = yup.object({
  fullName: yup.string().required("Full name is required"),
  // phoneNumber: yup
  //   .string()
  //   .matches(/^[0-9]{10}$/, "Phone number must be a 10-digit number")
  //   .test(
  //     "valid-start",
  //     "Phone number must start with 6, 7, 8, or 9",
  //     (value) => {
  //       if (!value) return false;
  //       return /^[6-9]/.test(value);
  //     }
  //   )
  //   .required("Phone number is required"),
  emergencyContactNumber: yup
    .string()
    .test(
      "valid-start",
      "Phone number must start with 6, 7, 8, or 9",
      (value) => {
        if (!value) return false;
        return /^[6-9]/.test(value);
      }
    )
    .nullable()
    .matches(
      /^[0-9]{10}$/,
      "Emergency contact number must be a 10-digit number"
    )
    .required("Emergency contact number is required"),

  aadhaarCard: yup
    .string()
    .required("Aadhaar card is required")
    .matches(/^[0-9]{12}$/, "Aadhaar card must be a 12-digit number"),
  address: yup.string().required("Address is required"),
  emailID: yup.string().required("Email ID is required"),
});

export const BabyDataValidation = yup.object({
  name: yup.string().required("Name is required"),
  dob: yup.string().required("Date of birth is required"),
  age: yup.string().required("Age is required"),
  aadharNumber: yup
    .string()
    .required("Aadhar number is required")
    .matches(/^[0-9]{12}$/, "Aadhar number must be a 12-digit number"),
  gender: yup.string().required("Gender is required"),
  birthWeight: yup.string().required("Birth weight is required"),
  height: yup.string().required("Height is required"),
  healthCircumference: yup
    .string()
    .required("Health circumference is required"),
  vaccine: yup.string().required("Vaccine is required"),
  notes: yup.string().required("Notes are required"),
});
