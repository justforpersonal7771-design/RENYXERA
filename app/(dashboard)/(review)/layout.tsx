import { EdHead } from "@/components/ui/editorial";
import { ReviewTabs } from "@/components/layout/review-tabs";
import { ReviewSnap } from "@/components/layout/review-snap";

/**
 * The Review tab bar lives in this layout, so it stays mounted while you move between Mistakes, Bookmarks, Notes and Revision: only the content
 * under it changes. On desktop the headline is one page and the workspace (tabs + list + reader) is the next, pinned to exactly one screen so the
 * lists scroll inside their own panes (see .rv-stage in globals.css and ReviewSnap).
 */
export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="rv-hero"><EdHead compact meta={["Review", "Where the marks went"]} line1="Every wrong answer" line2={<>is a <em>free lesson.</em></>} /></div>
      <div className="rv-stage"><ReviewTabs /><div className="ed ed-legacy contents">{children}</div></div>
      <ReviewSnap />
    </>
  );
}
