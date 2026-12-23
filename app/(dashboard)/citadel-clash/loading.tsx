/**
 * Shown inside the Battles shell while a Battles screen loads. Without it the generic dashboard skeleton showed first, and the whole game shell
 * (navigation, title) then appeared above it, pushing the content down by about 200 px on phones.
 */
export default function BattlesLoading() {
  return (
    <div className="w-full space-y-4" role="status" aria-label="Loading" aria-busy="true">
      <div className="h-12 w-48 animate-pulse rounded-xl bg-[var(--g-surface)] motion-reduce:animate-none" />
      <div className="h-[23rem] animate-pulse rounded-[28px] bg-[var(--g-surface)] motion-reduce:animate-none" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
