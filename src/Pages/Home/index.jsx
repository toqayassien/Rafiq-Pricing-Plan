import "../../App.css";
import BillPeriodToggle from "../../Components/BillPeriodToggle";
import Plans from "../../Components/Plans";
import Addons from "../../Components/Addons";
import OrderSummary from "../../Components/OrderSummary";

export default function Home() {
  return (
    <>
      <div className="flex flex-col gap-8 p-6 lg:p-8">
        <div className="flex flex-col gap-1">
          <p className="text-(--text-blue) uppercase font-semibold text-[14px] mb-1">
            Rafiq Saas
          </p>
          <h1 className="text-[2rem] font-bold">Choose your plan</h1>
          <p className="font-normal text-(--description-text)">
            Compare plans, select add-ons, and review your yearly subscription.
          </p>
        </div>
        <BillPeriodToggle />
        <div className="grid grid-cols-12 gap-8 mt-2">
          <div className="flex flex-col gap-10 col-span-12 lg:col-span-8">
            <Plans />
            <Addons />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <OrderSummary />
          </div>
        </div>
      </div>
    </>
  );
}
