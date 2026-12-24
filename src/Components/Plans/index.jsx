import { useContext } from "react";
import { AppContext } from "../../context";
import { plans } from "../../assets/data";
import checkmark from "../../assets/checkmark.svg"
import whiteCheck from "../../assets/whiteCheck.svg"

export default function Plans() {
  let { billPeriod, selectedPlan, setSelectedPlan } = useContext(AppContext);
  function handlePlanSelection(plan) {
    setSelectedPlan(plan);
  }
  let lastIndex = plans.length - 1;
  return (
    <>
      <div className="flex flex-col gap-4">
        <h2 className="font-bold text-[18px]">Plans</h2>
        <div className="grid grid-cols-12 gap-5">
          {plans.map((plan, i) => {
            return (
              <div
                onClick={() => handlePlanSelection(plan)}
                className={`relative col-span-12 lg:col-span-4 grid grid-cols-1 justify-between rounded-lg p-6 ${selectedPlan.id === plan.id ? "bg-(--sub-blue) border-2 border-(--text-blue)" : "bg-white border border-(--border-gray)"} ${i === lastIndex ? "md:col-span-12" : "md:col-span-6"}`}
              >
                {plan.recommended ? (
                  <div className="absolute -top-2.5 right-[5%] bg-[#F59E0B] text-white text-[11px] uppercase font-bold py-0.5 px-2.5 rounded-sm">
                    Recommended
                  </div>
                ) : null}
                <div className="pb-6">
                  <div className="flex flex-col border-b border-(--border-gray)">
                    <h2 className="font-bold text-[18px] mb-2">{plan.name}</h2>
                    <p className="text-(--description-text)">
                      {plan.description}
                    </p>
                    <div className="flex flex-col pt-3 pb-4 gap-px">
                      <p className="text-(--description-text)">
                        <span className="font-bold text-[30px] text-black">
                          $
                          {billPeriod === "yearly"
                            ? plan.yearlyPrice
                            : plan.monthlyPrice}
                        </span>
                        /mo
                      </p>
                      <p
                        className={
                          selectedPlan.id === plan.id
                            ? "text-(--text-blue) text-[13px] font-medium"
                            : "text-(--description-text) text-[13px]"
                        }
                      >
                        Billed annually (${plan.yearlyPrice}/yr)
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 pt-5">
                    <h3 className="text-(--description-text) uppercase text-[12px] font-semibold">
                      Included Features
                    </h3>
                    <div className="flex flex-col gap-2.5">
                      {plan.features.map((feature) => {
                        return (
                          <div className="flex gap-2.5">
                            <img
                              src={checkmark}
                              alt=""
                              width="16px"
                              height="16px"
                            />
                            <p className="text-(--text-black) text-[14px]">
                              {feature}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handlePlanSelection(plan.id)}
                  className={`border border-(--text-blue) rounded-lg px-4 py-2.5 font-semibold text-[14px] ${selectedPlan.id === plan.id ? "bg-(--text-blue) text-white" : "text-(--text-blue)"}`}
                >
                  {selectedPlan.id === plan.id ? (
                    <div className="flex justify-center items-center gap-2">
                      <img src={whiteCheck} />
                      Selected Plan
                    </div>
                  ) : (
                    `Select ${plan.name}`
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
