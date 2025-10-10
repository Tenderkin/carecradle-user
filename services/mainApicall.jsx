import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router";
import { Alert } from "react-native";

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BASEURL,
  timeout: 30000,
});

// Interceptors
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", {
      message: error.message,
      code: error.code,
      status: error?.response?.status,
      data: error?.response?.data,
    });
    return Promise.reject(error);
  }
);

export const AxiosServices = {
  async request(url, method = "POST", data = {}, headers = {}) {
    try {
      const token = await AsyncStorage.getItem("token");
      const logintoken = await AsyncStorage.getItem("nonverifiedtoken");
      const isFormData = data instanceof FormData;
      const finaltoken = token || logintoken;
      console.log("final token", process.env.EXPO_PUBLIC_BASEURL);

      const response = await api({
        url,
        method,
        ...(method.toUpperCase() !== "GET" && { data }),
        headers: {
          ...headers,
          ...(finaltoken && { Authorization: `Bearer ${finaltoken}` }),
          ...(isFormData && { "Content-Type": "multipart/form-data" }),
        },
      });

      return response;
    } catch (error) {
      console.log("url", url);
      console.error("Request Failed:", error?.response?.status);

      if (
        error?.response?.status === 502 &&
        url === "/user/user-subscription-status"
      ) {
        Alert.alert("Server Error", "Bad Gateway. Please try again later.", [
          { text: "OK" },
        ]);
      }

      if (
        error?.response?.data?.message === "User not found" &&
        url === "/user/user-subscription-status"
      ) {
        await AsyncStorage.removeItem("token");
        router.replace("/(auth)");
      }
      throw error; // better to throw instead of returning error
    }
  },
};
