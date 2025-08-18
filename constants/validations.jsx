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
