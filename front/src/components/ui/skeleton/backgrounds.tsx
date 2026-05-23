export function DashboardPageBackground() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#FAFAF9_35%,transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_55%_at_50%_-5%,rgba(255,255,255,0.95),transparent_50%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(70vh,560px)] bg-gradient-to-t from-stone-200/35 to-transparent"
      />
    </>
  );
}

/** Shared marketing backdrop tints (lavender / indigo — no strong pink). */
export const landingBackdropSplitClass =
  'bg-[linear-gradient(105deg,#EDE9FE_0%,#F5F3FF_30%,#FAFAFF_55%,#F3F0FF_88%,#EDE9FE_100%)] opacity-85';

export const landingBackdropCornerRightClass =
  'bg-[radial-gradient(115%_100%_at_100%_100%,rgba(79,70,229,0.26)_0%,rgba(124,58,237,0.12)_38%,rgba(167,139,250,0.05)_62%,transparent_78%)]';

export function LandingPageBackground() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#FCFAFF_14%,transparent_42%)]"
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${landingBackdropSplitClass}`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(115%_100%_at_0%_100%,rgba(55,48,163,0.78)_0%,rgba(91,33,182,0.42)_32%,rgba(124,58,237,0.14)_58%,transparent_76%)]"
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${landingBackdropCornerRightClass}`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_58%_at_50%_36%,rgba(253,252,255,0.92)_0%,rgba(253,252,255,0.35)_48%,transparent_74%)]"
      />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-[min(52vh,480px)] w-[min(92vw,680px)] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/95 via-violet-50/25 to-transparent blur-3xl" />
    </>
  );
}
