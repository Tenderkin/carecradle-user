import { AxiosServices } from "./mainApicall";

export const loginRequest = async (data) => {
  console.log("dtaa", data);
  const res = await AxiosServices.request("/user/login", "POST", data);
  console.log("reponse", res);
  if (res.status !== 200) {
    if (res.status === 500) {
      throw new Error("Internal Server Error");
    }
    throw new Error(res.response.data.message || "Login failed");
  }
  return res;
};
export const OTPVerificationApi = async (data) => {
  console.log("dtaa", data);
  const res = await AxiosServices.request("/user/verify-otp", "POST", data);
  console.log("reponse", res);
  if (res.status !== 200) {
    if (res.status === 500) {
      throw new Error("Internal Server Error");
    }
    throw new Error(res.response.data.message || "Login failed");
  }
  return res;
};
