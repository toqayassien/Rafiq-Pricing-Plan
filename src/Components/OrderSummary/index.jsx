import { useContext, useState } from "react";
import { AppContext } from "../../context";
import { addons } from "../../assets/data";
import {Link} from 'react-router'
import arrow from '../../assets/arrow.svg'

export default function OrderSummary() {
  const { selectedPlan, billPeriod, selectedAddons } = useContext(AppContext);
  const addonsList = addons?.filter((addon) => selectedAddons.has(addon.id));
  let addonsTotal = 0;

  addonsList.map((addon) => {
    billPeriod === "yearly"
      ? (addonsTotal += addon.yearlyPrice)
      : (addonsTotal += addon.monthlyPrice);
  });

  return (
    <>
      <div className="gap-3 p-6 bg-white rounded-lg border border-(--border-gray)">
        <h3 className="pb-3 border-b border-(--border-gray) mb-3 text-[18px] font-bold">
          Order Summary
        </h3>
        <div className="grid grid-cols-12">
          <div className="col-span-12 md:col-span-6 lg:col-span-12 flex flex-col gap-2 pt-1 pb-5 border-b border-(--border-gray)">
            <h4 className="uppercase text-(--description-text) font-semibold text-[12px]">
              Selected Plan
            </h4>
            <div>
              <div className="flex md:flex-col lg:flex-row justify-between">
                <h2 className="font-bold text(--text-black) text-[16px]">
                  {selectedPlan.name} Plan
                </h2>
                <p className="text-[13px] text-(--description-text) md:block lg:hidden hidden">
                  Billing Period:{" "}
                  <span className="text-(--text-black) text-[13px]">
                    {billPeriod === "yearly" ? "Yearly" : "Monthly"}
                  </span>
                </p>
                <p className="text-[16px] font-bold text-(--text-black) md:text-(--text-blue)">
                  $
                  {billPeriod === "yearly"
                    ? selectedPlan.yearlyPrice
                    : selectedPlan.monthlyPrice}
                  <span className="text-(--description-text) text-[12px] md:text-(--text-blue)">
                    {billPeriod === "yearly" ? "/yr" : "/mo"}
                  </span>
                </p>
              </div>
              <p className="text-[13px] text-(--description-text) sm:hidden lg:block">
                Billing Period:{" "}
                <span className="text-(--text-black) text-[13px]">
                  {billPeriod === "yearly" ? "Yearly" : "Monthly"}
                </span>
              </p>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-12 pt-2 pb-5 flex flex-col gap-2.5 border-b border-(--border-gray)">
            <h4 className="uppercase text-(--description-text) font-semibold text-[12px]">
              Selected Add-ons ({selectedAddons.size})
            </h4>
            <div className="flex flex-col gap-2">
              {addonsList.map((addon) => {
                return (
                  <>
                    <div className="flex justify-between">
                      <p className="text-[14px]">{addon.name}</p>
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
        </div>
        <div className="md:grid md:grid-cols-12 md:items-end md:justify-between gap-2 pt-3">
          <div className="md:col-span-4 lg:col-span-12 sm:col-span-12 flex-col py-3 gap-2.5">
            <div className="flex justify-between">
              <p className="text-[14px] text-(--description-text)">Base Plan</p>
              <p className="font-medium text-[14px]">
                $
                {billPeriod === "yearly"
                  ? `${selectedPlan.yearlyPrice}/yr`
                  : `${selectedPlan.monthlyPrice}/mo`}
              </p>
            </div>
            <div className="flex justify-between mb-2">
              <p className="text-[14px] text-(--description-text)">Add-ons</p>
              <p className="font-medium text-[14px]">
                $
                {billPeriod === "yearly"
                  ? `${addonsTotal}/yr`
                  : `${addonsTotal}/mo`}
              </p>
            </div>
            <div className="border-t border-(--border-gray) md:border-0 lg:border-t lg:border-(--border-gray) flex justify-between pt-4">
              <p className="font-bold">Final Total</p>
              <p className="text-(--text-blue) font-bold text-2xl relative lg:right-[14%] md:right-0">
                $
                {billPeriod === "yearly"
                  ? selectedPlan.yearlyPrice + addonsTotal
                  : selectedPlan.monthlyPrice + addonsTotal}
                <span className="text-(--description-text) text-sm">
                  {billPeriod === "yearly" ? "/yr" : "/mo"}
                </span>
              </p>
            </div>
          </div>
            <Link to="/confirmation" className="md:col-span-6 md:col-start-7 lg:col-span-12 sm:col-span-12 w-full flex items-center justify-center gap-2 text-[14px] py-3 px-4 rounded-lg bg-(--text-blue) text-white">
              Continue with this plan
              <img
                src={arrow}
                alt=""
                width="16px"
                height="16px"
              />
            </Link>
        </div>
      </div>
    </>
  );
}
