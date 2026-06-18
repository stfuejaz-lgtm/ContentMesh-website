/**
 * Fixed, full-viewport ambient gradient field (blue + red glows on black).
 * Sits behind all content so iOS-style glass surfaces pick up the color.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Blue glow — top left */}
      <div className="absolute -left-32 top-[-12%] h-[42rem] w-[42rem] rounded-full bg-brand-600/25 blur-[140px] dark:bg-brand-600/30" />
      {/* Red glow — top right */}
      <div className="absolute -right-24 top-[8%] h-[38rem] w-[38rem] rounded-full bg-accent-600/20 blur-[140px] dark:bg-accent-600/25" />
      {/* Deep blue glow — bottom */}
      <div className="absolute bottom-[-18%] left-1/3 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-brand-700/15 blur-[150px] dark:bg-brand-800/25" />
      {/* Subtle red glow — lower left */}
      <div className="absolute bottom-[2%] left-[-10%] h-[26rem] w-[26rem] rounded-full bg-accent-500/10 blur-[130px] dark:bg-accent-700/20" />

      {/* Fine grid texture */}
      <div
        className="absolute inset-0 opacity-[0.18] dark:opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(125,140,180,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,140,180,0.12) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 80%)",
        }}
      />
    </div>
  );
}
