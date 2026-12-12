/**
 * Slide-up text hover. The label sits in a one-line window; on hover of the nearest link or
 * button the text rolls up and an identical copy rolls in from below (see app/motion-fx.css).
 * The copy is CSS-generated from data-t and is hidden from screen readers.
 * Use only on short single-line labels (nav items, footer links, buttons).
 */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="roll-in" data-t={children}>{children}</span>
    </span>
  );
}
