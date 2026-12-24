import { createContext, useState } from "react";

export const AppContext = createContext();

export function MainContext({ children }) {

  const [billPeriod, setBillPeriod] = useState("yearly");
  let [selectedAddons, setSelectedAddons] = useState(new Set());
  let [selectedPlan, setSelectedPlan] = useState({
    id: "professional",
    name: "Professional",
    description: "For growing teams",
    monthlyPrice: 29,
    yearlyPrice: 290,
    features: [
      "Unlimited projects",
      "50 GB storage",
      "Team collaboration",
      "Priority email support",
    ],
    recommended: true,
  });
  return (
    <>
      <AppContext.Provider
        value={{
          billPeriod,
          setBillPeriod,
          selectedPlan,
          setSelectedPlan,
          selectedAddons,
          setSelectedAddons,
        }}
      >
        {children}
      </AppContext.Provider>
    </>
  );
}
