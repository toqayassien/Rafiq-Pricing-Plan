import { useContext } from "react";
import { AppContext } from "../../context";
import "./index.css";
import { addons } from "../../assets/data";
import confirm from "../../assets/confirm.svg";
import tabletConfirm from "../../assets/tabletConfirm.svg";
import certificate from "../../assets/certificate.svg";
import download from "../../assets/download.svg";
import checkmark from "../../assets/checkmark.svg";
import tabletCheckmark from "../../assets/tabletCheckmark.svg";

export default function Confirmation() {
  const { billPeriod, selectedPlan, selectedAddons } = useContext(AppContext);
  const addonsList = addons?.filter((addon) => selectedAddons.has(addon.id));
  let addonsTotal = 0;

  addonsList.map((addon) => {
    billPeriod === "yearly"
      ? (addonsTotal += addon.yearlyPrice)
      : (addonsTotal += addon.monthlyPrice);
  });

  return (
    <>
      <div className="grid grid-cols-1 justify-center items-center gap-5 md:gap-8 mx-auto text-center px-5 py-6 lg:px-20 md:px-8  w-full lg:w-3/4">
        <p className="uppercase font-semibold text-(--second-gray) text-[12px] lg:mb-1 text-center">
          Rafiq Saas
        </p>
        <div className="flex flex-col gap-3 lg:gap-5 lg:pb-8 lg:px-40">
          <img src={confirm} alt="" className="mx-auto md:hidden lg:block" />
          <img
            src={tabletConfirm}
            alt=""
            className="mx-auto hidden md:block lg:hidden"
          />
          <h1 className="text-(--second-black) font-semibold text-[22px] lg:text-[28px]">
            Subscription Confirmed
          </h1>
          <p className="text-(--second-gray) text-[14px]">
            Thank you for subscribing to Rafiq SaaS. Your plan is now active and
            a receipt has been sent to your email.
          </p>
          <div className="border border-(--second-border) w-fit mx-auto px-3 py-1.5 lg:px-3.5 flex lg:gap-1 items-center bg-(--bg-gray) md:bg-white lg:bg-gray rounded-full text-[11px] md:text-[12px] md:text-(--second-gray)">
            <span className="bg-[#006C4A] rounded-full w-2 h-2 hidden lg:inline-block"></span>
            <p className="font-medium">
              Order #RF-{Math.floor(Math.random() * 3000)}-
              {Math.floor(Math.random() * 9000)} •{" "}
              {billPeriod === "yearly" ? "Yearly" : "Monthly"} Billing • Active
              Immediately
            </p>
          </div>
        </div>
        <div className="grid grid-cols-12 bg-white border border-(--second-border) rounded-lg p-5 lg:p-8">
          <div className="col-span-12 flex flex-col gap-2 lg:gap-3 md:gap-1 pb-5">
            <p className="text-[12px] text-(--second-gray) text-left">
              Selected Plan
            </p>
            <div className="flex items-center justify-between bg-[#2563EB33] /20 md:bg-transparent lg:bg-[#2563EB33] /20 p-3 lg:p-4 rounded-lg">
              <div className="flex items-center gap-3">
                <img src={certificate} alt="" className="hidden lg:block" />
                <div className="text-left md:flex lg:block md:items-center md:gap-2">
                  <p className="font-semibold text-(--second-black)">
                    {selectedPlan.name} Plan
                  </p>
                  <p className="text-[13px] text-(--second-blue) lg:text-(--second-gray) md:font-medium md:text-[11px] md:rounded-full md:inline md:bg-(--bg-gray) lg:bg-transparent md:py-0.5 md:px-2.5 lg:p-0">
                    {billPeriod === "yearly" ? "Yearly" : "Monthly"} Billing
                  </p>
                </div>
              </div>
              <p className="font-semibold">
                $
                {billPeriod === "yearly"
                  ? `${selectedPlan.yearlyPrice}/yr`
                  : `${selectedPlan.monthlyPrice}/mo`}
              </p>
            </div>
          </div>
          <div className="col-span-12 border-y border-(--second-border) flex flex-col gap-3 items-start py-5 ">
            <h4 className="uppercase text-(--description-text) font-semibold text-[12px]">
              Selected Add-ons ({selectedAddons.size})
            </h4>
            <div className="w-full">
              {addonsList.map((addon) => {
                return (
                  <>
                    <div className="flex justify-between border-b border-(--second-border) py-2.5 last:odd:border-0">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={checkmark}
                          alt=""
                          className="block md:hidden lg:block"
                        />
                        <img
                          src={tabletCheckmark}
                          alt=""
                          className="hidden md:block lg:hidden"
                        />
                        <p className="text-[14px]">{addon.name}</p>
                      </div>
                      <p className="text-[14px] font-medium">
                        $
                        {billPeriod === "yearly"
                          ? `${addon.yearlyPrice}/yr`
                          : `${addon.monthlyPrice}/mo`}
                      </p>
                    </div>
                  </>
                );
              })}
            </div>
          </div>
          <div className="col-span-12 flex flex-col gap-2.5 pt-5">
            <div className="flex justify-between w-full text-[14px] text-(--second-gray)">
              <p>Base Plan</p>
              <p>
                $
                {billPeriod === "yearly"
                  ? `${selectedPlan.yearlyPrice}yr`
                  : `${selectedPlan.monthlyPrice}/mo`}
              </p>
            </div>
            <div className="flex justify-between w-full text-[14px] text-(--second-gray)">
              <p>Add-ons</p>
              <p>
                $
                {billPeriod === "yearly"
                  ? `${addonsTotal}yr`
                  : `${addonsTotal}/mo`}
              </p>
            </div>
            <div className="col-span-12 flex justify-between pt-3 font-semibold border-t border-(--second-border)">
              <p>Final Total</p>
              <p>
                $
                {billPeriod === "yearly"
                  ? `${selectedPlan.yearlyPrice + addonsTotal}/yr`
                  : `${selectedPlan.monthlyPrice + addonsTotal}/mo`}
              </p>
            </div>
          </div>
        </div>
        <div className="col-span-1 flex w-full lg:justify-end md:justify-center lg:mt-6">
          <button
            onClick={() => window.print()}
            className="w-full md:w-fit cursor-pointer flex items-center justify-center gap-2 py-2.5 px-4 bg-white rounded-lg border border-(--second-border)"
          >
            <img src={download} alt="" /> Download Invoice
          </button>
        </div>
      </div>
    </>
  );
}
