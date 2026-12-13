import { EdHead } from "@/components/ui/editorial";
import { PlansContent } from "@/components/billing/plans-content";

export default function PlansPage() {
  return <><EdHead meta={["Pricing", "Prices in ₹ · cancel any time"]} line1="Pay for the rank," line2={<><em>not the noise.</em></>} /><PlansContent /></>;
}
