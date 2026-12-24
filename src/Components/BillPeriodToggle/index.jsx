import { useContext } from "react";
import { AppContext } from "../../Context";

export default function BillPeriodToggle() {
  const { billPeriod, setBillPeriod } = useContext(AppContext);

  function changeBillPeriod(e) {
    setBillPeriod(e.currentTarget.value);
  }

  return (
    <>
      <div className="w-full md:w-fit bg-white">
        <div className="flex rounded-lg border border-(--border-gray) gap-2 p-1">
          <button
            value="monthly"
            onClick={changeBillPeriod}
            className={`grow py-2 px-5 text-(--description-text) text-center rounded-md text-[14px] font-semibold ${billPeriod === "monthly" ? "bg-(--text-blue) text-white" : null}`}
          >
            Monthly
          </button>
          <button
            value="yearly"
            onClick={changeBillPeriod}
            className={`grow flex items-center justify-center gap-2 py-2 px-5 text-(--description-text) rounded-md text-[14px] font-semibold ${billPeriod === "yearly" ? "bg-(--text-blue) text-white" : null}`}
          >
            Yearly
            <span className="bg-(--sub-blue) text-(--text-blue) font-bold py-0.5 px-2 rounded-sm text-[11px]">
              Save 17%
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
