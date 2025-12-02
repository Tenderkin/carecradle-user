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

//resend otp

export const ResendOTPApi = async () => {
  const res = await AxiosServices.request("/user/resend-otp", "POST");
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
//get progile data
export const GetProfileApi = async () => {
  const res = await AxiosServices.request("/user/get-profile", "GET");
  return res;
};
//settings api
export const SettingsApi = async () => {
  const res = await AxiosServices.request("/user/get-settings", "GET");
  return res;
};
//need help
export const NeedHelpsApi = async () => {
  const res = await AxiosServices.request("/user/get-needhelp", "GET");
  return res;
};
//get kyc status
export const KYCStatusApi = async () => {
  const res = await AxiosServices.request("/user/kyc-status", "GET");
  return res;
};
//add baby data
export const AddBabyDataApi = async (data) => {
  const res = await AxiosServices.request("/user/add-baby", "POST", data);
  return res;
};
//all babies
export const AllBabiesApi = async () => {
  const res = await AxiosServices.request("/user/user-babies", "GET");
  return res;
};
//slots by id
export const AllSlotsApi = async (id) => {
  const res = await AxiosServices.request(
    `/user/care-packages/${id}/slots`,
    "GET"
  );
  return res;
};
//create order
export const CrateOrderApi = async (data) => {
  const res = await AxiosServices.request(
    `/user/subscribe-to-package`,
    "POST",
    data
  );
  return res;
};
//subscription status
export const SubscriptionStatusApi = async () => {
  const res = await AxiosServices.request(
    `/user/user-subscription-status`,
    "GET"
  );
  // await UseHandleAPIError(res);
  return res;
};
//get yoga sessions
export const GetYogaSessionsApi = async () => {
  const res = await AxiosServices.request(`/user/yoga-access`, "GET");
  return res;
};

export const GetVideoSessionsApi = async () => {
  const res = await AxiosServices.request(
    `/user/video-consultation-requests`,
    "GET"
  );
  return res;
};
//today booking
export const GetTodayBookingsApi = async () => {
  const res = await AxiosServices.request(`/user/your-today-bookings`, "GET");
  return res;
};
//verify order
export const VerifyOrderApi = async (data) => {
  console.log("data for verify order payment ", data);
  const res = await AxiosServices.request(`/user/verify-payment`, "POST", data);
  return res;
};
//delete baby by id
export const DeleteBaby = async (id) => {
  const res = await AxiosServices.request(`/user/baby/delete/${id}`, "DELETE");
  return res;
};
//get baby by id
export const GetBabysApi = async (id) => {
  const res = await AxiosServices.request(`/user/baby/${id}`, "GET");
  return res;
};
//update baby data
export const UpdateBabysApi = async ({ id, data }) => {
  const res = await AxiosServices.request(`/user/baby/edit/${id}`, "PUT", data);
  return res;
};
//pause subscription
export const PauseSubscriptionApi = async ({ id, data }) => {
  const res = await AxiosServices.request(
    `/user/pause-subscription/${id}`,
    "POST",
    data
  );
  return res;
};
//gwt paused dates
export const GetPausedDatesApi = async (id) => {
  const res = await AxiosServices.request(`/user/paused-dates/${id}`, "GET");
  return res;
};
//cancel subscription
export const CancelSubscriptionApi = async (payload) => {
  console.log("cancel data", payload); // should now show { subscriptionId: "xyz" }
  const res = await AxiosServices.request(
    `/user/cancel-subscription`,
    "POST",
    payload
  );
  return res;
};
//get all slots for video call
export const VideoCallSlotsApi = async () => {
  const res = await AxiosServices.request(
    `/user/video-consultation-slots`,
    "POST"
  );
  return res;
};
//enroll videp
export const EnrollVideoApi = async (data) => {
  const res = await AxiosServices.request(
    `/user/enroll-videoconsultation`,
    "POST",
    data
  );
  return res;
};
//update slot
export const UpdateSlotApi = async (data) => {
  const res = await AxiosServices.request(
    `/user/slotchange-request`,
    "POST",
    data
  );
  return res;
};
// add review
export const AddReviewApi = async ({ id, data }) => {
  const res = await AxiosServices.request(
    `/user/add-review/${id}`,
    "POST",
    data
  );
  return res;
};
//subscription details
export const SubscriptionDetailsApi = async () => {
  const res = await AxiosServices.request(`/user/user-current-plan`, "GET");
  return res;
};
//remender days
export const RemainderDaysApi = async () => {
  const res = await AxiosServices.request(`/user/subscription-status`, "GET");
  return res;
};
//delete account
export const DeleteAccountApi = async (data) => {
  const res = await AxiosServices.request(`/user/delete-account`, "POST", data);
  return res;
};
//update nurse visit
export const UpdateNurseVisitApi = async (data) => {
  const res = await AxiosServices.request(
    `/user/update-nurse-visit`,
    "POST",
    data
  );
  return res;
};
//get all notifications
export const AllNotificationsApi = async () => {
  const res = await AxiosServices.request(`/user/user-notifications`, "GET");
  return res;
};
//delete notificstion
export const DeleteNotificatipnApi = async (id) => {
  const res = await AxiosServices.request(
    `/user/delete-notifications/${id}`,
    "DELETE"
  );
  return res;
};
//read notifications
export const ReadNotificationsApi = async () => {
  const res = await AxiosServices.request(`/user/notifications`, "PATCH");
  return res;
};
//logout api
export const LogoutApi = async () => {
  const res = await AxiosServices.request(`/user/logout`, "POST");
  return res;
};
//type of consulation
export const TypeOfConsulationsApi = async (id) => {
  const res = await AxiosServices.request(`/user/care-package/${id}`, "GET");
  return res;
};

export const CancelConsulationApi=async(data)=>{
  const res=await AxiosServices.request("/user/cancel-videoconsultation","POST",data)
  return res;
}
