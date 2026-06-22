/**
 * Fixed, full-viewport ambient gradient field in the ContentMesh brand colors
 * (orange + blue + cream). Sits behind all content so glass surfaces pick up
 * the brand tint. Tuned soft for the light canvas, richer in dark mode.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Orange glow — top left */}
      <div className="absolute -left-32 top-[-12%] h-[42rem] w-[42rem] rounded-full bg-brand-500/15 blur-[140px] dark:bg-brand-500/25" />
      {/* Blue glow — top right */}
      <div className="absolute -right-24 top-[6%] h-[40rem] w-[40rem] rounded-full bg-accent-500/15 blur-[140px] dark:bg-accent-600/30" />
      {/* Cream wash — center */}
      <div className="absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-cream-300/30 blur-[150px] dark:bg-cream-400/10" />
      {/* Orange glow — lower left */}
      <div className="absolute bottom-[2%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-brand-400/10 blur-[130px] dark:bg-brand-600/20" />
      {/* Blue glow — bottom */}
      <div className="absolute bottom-[-16%] left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent-400/10 blur-[150px] dark:bg-accent-800/30" />

      {/* Fine grid texture */}
      <div
        className="absolute inset-0 opacity-[0.16] dark:opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(120,130,160,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,130,160,0.12) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 80%)",
        }}
      />
    </div>
  );
}
