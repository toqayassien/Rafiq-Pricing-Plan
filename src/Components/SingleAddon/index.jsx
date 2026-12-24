import { useContext, useRef, useState } from "react";
import { AppContext } from "../../context";
import checkbox from "../../assets/checkbox.svg"
import checkedbox from "../../assets/checkedbox.svg"

export default function SingleAddon({ addon }) {
  const { billPeriod, selectedAddons, setSelectedAddons } =
    useContext(AppContext);
  // const [addonSelected, setAddonSelection] = useState(false);
  const addonSelected = selectedAddons.has(addon.id);

  function handleAddonSelection(addon) {
    // setAddonSelection(!addonSelected);
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      if (next.has(addon.id)) {
        next.delete(addon.id);
      } else {
        next.add(addon.id);
      }
      return next;
    });
  }
  return (
    <>
      <div
        className={`col-span-12 lg:col-span-6 flex items-start border rounded-lg p-4 gap-3.5 ${addonSelected ? "bg-(--sub-blue) border-(--text-blue)" : "bg-white border-(--border-gray)"}`}
        onClick={() => handleAddonSelection(addon)}
      >
        <img
          src={
            addonSelected
              ? checkedbox
              : checkbox
          }
          alt=""
          width="20px"
          height="20px"
        />
        <div className="flex flex-col w-full">
          <div className="flex justify-between">
            <h3 className="font-semibold text-(--text-black)">{addon.name}</h3>
            <p
              className={`font-bold text-[14px] ${addonSelected ? "text-(--text-blue)" : "text-(--text-black)"}`}
            >
              {billPeriod === "yearly" ? addon.yearlyPrice : addon.monthlyPrice}
              <span className="font-normal text-[12px] text-(--description-text)">
                {billPeriod === "yearly" ? "/yr" : "/mo"}
              </span>
            </p>
          </div>
          <p className="text-(--description-text) text-[13px]">
            {addon.description}
          </p>
        </div>
      </div>
    </>
  );
}
