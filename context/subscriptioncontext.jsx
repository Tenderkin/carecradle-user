import { createContext, useContext, useState } from "react";

const subContext = createContext();

export const useSubContext = () => useContext(subContext);

export const SubscriptionProvider = ({ children }) => {
  const [subscriptionPackage, setSubscriptionPackage] = useState({
    id: "",
    name: "",
    amount: "",
    babyId: "",
    days: "",
  });

  const storePackageData = (data) => {
    setSubscriptionPackage((prev) => ({
      ...prev,
      ...data, // merge new data with previous
    }));
  };
  const RemovePackageData = () => {
    setSubscriptionPackage({
      id: "",
      name: "",
      amount: "",
      babyId: "",
    });
  };
  return (
    <subContext.Provider
      value={{ storePackageData, subscriptionPackage, RemovePackageData }}
    >
      {children}
    </subContext.Provider>
  );
};
