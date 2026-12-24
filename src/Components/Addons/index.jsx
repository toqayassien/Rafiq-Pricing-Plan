import SingleAddon from "../SingleAddon";
import { addons } from "../../assets/data";
import { useContext } from "react";
import { AppContext } from "../../Context";
export default function Addons() {
  const {selectedAddons} = useContext(AppContext)
  return (
    <>
      <div>
        <div className="flex justify-between">
          <h3 className="font-bold text-lg mb-4">Available Add-ons</h3>
          <p className="text-(--description-text)">{selectedAddons.size} Selected</p>
        </div>
        <div className="grid grid-cols-12 gap-4">
          {addons.map((addon) => {
            return <SingleAddon addon={addon} />
          })}
        </div>
      </div>
    </>
  );
}
