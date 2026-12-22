import { EdHead } from "@/components/ui/editorial";
import { PlansContent } from "@/components/billing/plans-content";

export default function PlansPage() {
  return (
    <>
      <div className="plans-hd"><EdHead compact meta={["Pricing", "Prices in ₹ · cancel any time"]} line1="Pay for the rank," line2={<><em>not the noise.</em></>} /></div>
      <PlansContent />
    </>
  );
}
