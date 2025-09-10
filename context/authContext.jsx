import AsyncStorage from "@react-native-async-storage/async-storage";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  AllNotificationsApi,
  GetProfileApi,
  SettingsApi,
} from "../services/calls";

const { createContext } = require("react");

const authcontext = createContext();

export const useAuth = () => useContext(authcontext);

export const AuthProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const [token, setToken] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [coards, setCoards] = useState({
    lat: "",
    long: "",
    address: "",
  });

  useEffect(() => {
    async function getToken() {
      const token = await AsyncStorage.getItem("token");
      setToken(token);
    }
    getToken();
  }, []);

  const { data: profiledata, refetch } = useQuery({
    queryKey: ["getProfile", token],
    queryFn: GetProfileApi,
    enabled: !!token,
  });

  const { data: settings } = useQuery({
    queryKey: ["settings", token],
    queryFn: SettingsApi,
    enabled: !!token,
  });

  const { data: notifications, refetch: notificationRefetch } = useQuery({
    queryKey: ["notifications", token],
    queryFn: AllNotificationsApi,
    enabled: !!token,
  });

  const HandleLogin = async (phoneNumber) => {
    const token = await AsyncStorage.getItem("nonverifiedtoken");
    setPhoneNumber(phoneNumber);
    await AsyncStorage.setItem("phoneNumber", phoneNumber);
    await AsyncStorage.setItem("token", token);
    setToken(token);
    queryClient.invalidateQueries(["getProfile"]);
    await AsyncStorage.removeItem("nonverifiedtoken");
  };
  const HandleLogout = async (deleted = false) => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("phoneNumber");
    await AsyncStorage.removeItem("nonverifiedtoken");
    setPhoneNumber("");
    setToken("");
    queryClient.removeQueries(["getProfile"]);
    router.replace({
      pathname: "/paymentfailed",
      params: { comingFrom: deleted ? "delete" : "logout" },
    });
  };

  const SaveAddress = (lat, long, address) => {
    setCoards({ lat, long, address });
  };
  const RemoveAddress = () => {
    setCoards({});
  };

  return (
    <authcontext.Provider
      value={{
        token,
        HandleLogin,
        HandleLogout,
        phoneNumber,
        profileData: profiledata?.data,
        settingsData: settings?.data,
        refetch,
        notificationData: notifications?.data?.notifications,
        notficationCount: notifications?.data?.count,
        notificationRefetch: notificationRefetch,
        SaveAddress,
        coards,
      }}
    >
      {children}
    </authcontext.Provider>
  );
};
