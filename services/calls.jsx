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
// add profile
export const AddProfielApi = async (data) => {
  const res = await AxiosServices.request("/user/create-profile", "POST", data);
  return res;
};
//kyc slot
export const KYCSlot = async (data) => {
  const res = await AxiosServices.request("/user/set-kyc-slot", "POST", data);
  return res;
};
//all pacakges
export const AllPackagesApi = async () => {
  const res = await AxiosServices.request("/user/all-packages", "GET");
  return res;
};

//all banners in home screen
export const AllBannersApi = async () => {
  const res = await AxiosServices.request("/user/get-home-banners", "GET");
  return res;
};
