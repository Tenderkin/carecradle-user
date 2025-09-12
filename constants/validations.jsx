import * as yup from "yup";
const nameregex = /^[A-Z][a-zA-Z\s]*$/;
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
  fullName: yup
    .string()
    .min(3, "Full name must be 3 to 25 characters long")
    .max(25, "Full name must be 3 to 25 characters long")
    .matches(nameregex, "Full name should contain only letters and spaces")
    .required("Full name is required"),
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
    .required("Aadhaar/PAN card is required")
    .min(10, "Aadhaar/PAN card should be at least 10 characters")
    .max(12, "Aadhaar/PAN card should be at most 12 characters"),
  address: yup.string().required("Address is required"),
  emailID: yup
    .string()
    .max(75, "Email should not exceed 75 characters")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|org|net|edu|gov|mil|in|us|uk|au|ca|eu)$/,
      "Invalid email format"
    )
    .test(
      "must-contain-dot",
      "Invalid email format.Missing '.' in domain.",
      (value) => value && value.includes(".")
    )
    .test(
      "no-invalid-start-end",
      "Invalid email format",
      (value) => value && !/^[^a-zA-Z0-9]|[^a-zA-Z0-9]$/.test(value)
    )
    .test(
      "no-consecutive-dots",
      "Email cannot contain consecutive dots.",
      (value) => value && !/\.\./.test(value)
    )

    .email("Invalid email format")
    .required("Email is required"),
});

export const BabyDataValidation = yup.object({
  name: yup
    .string()
    .min(3, "Baby name must be 3 to 25 characters long")
    .max(25, "Baby name must be 3 to 25 characters long")
    .matches(nameregex, "Baby name should contain only letters and spaces")
    .required("Baby name is required"),
  dob: yup.string().required("Date of birth is required"),
  age: yup.string().required("Age is required"),
  aadharNumber: yup
    .string()
    .nullable()
    .matches(/^[0-9]{12}$/, "Aadhar number must be a 12-digit number"),
  gender: yup.string().required("Gender is required"),
  birthWeight: yup.string().required("Birth weight is required"),
  height: yup.string().required("Height is required"),
  healthCircumference: yup
    .string()
    .required("Health circumference is required"),
  vaccine: yup.string().required("Vaccine is required"),
  notes: yup.string().nullable(),
});
