import { EdHead } from "@/components/ui/editorial";
import { ReviewTabs } from "@/components/layout/review-tabs";

/** The Review tab bar lives in this layout, so it stays mounted while you move between Mistakes, Bookmarks, Notes and Revision: only the content under it changes. */
export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  return <><EdHead compact meta={["Review", "Where the marks went"]} line1="Every wrong answer" line2={<>is a <em>free lesson.</em></>} /><ReviewTabs /><div className="ed ed-legacy contents">{children}</div></>;
}
