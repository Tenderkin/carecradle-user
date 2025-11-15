import { createContext, useContext, useState } from "react";

const subContext = createContext();

export const useSubContext = () => useContext(subContext);

export const SubscriptionProvider = ({ children }) => {
  const [appLoaded, setApploaded] = useState(false);
  const [subscriptionPackage, setSubscriptionPackage] = useState({
    id: "",
    name: "",
    amount: "",
    babyId: "",
    days: "",
    minDays:""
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
      minDays:""
    });
  };

  const StoreAppLoaded = () => {
    setApploaded(true);
  };
  return (
    <subContext.Provider
      value={{
        storePackageData,
        subscriptionPackage,
        RemovePackageData,
        appLoaded,
        StoreAppLoaded,
      }}
    >
      {children}
    </subContext.Provider>
  );
};
