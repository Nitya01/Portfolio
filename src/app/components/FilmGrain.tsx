export function FilmGrain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        opacity: 0.035,
        mixBlendMode: "overlay",
      }}
    />
  );
}

export function FilmReelDivider() {
  return (
    <div
      className="relative flex items-center gap-4 overflow-hidden"
      style={{ padding: "0 4rem", margin: "0 auto", maxWidth: "72rem" }}
    >
      <div
        style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(200,134,10,0.3))" }}
      />
      <div className="flex gap-1.5 items-center" aria-hidden>
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: "10px",
              height: "7px",
              border: "1px solid rgba(200,134,10,0.4)",
              borderRadius: "1px",
              background: i === 3 ? "rgba(200,134,10,0.15)" : "transparent",
            }}
          />
        ))}
      </div>
      <div
        style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, rgba(200,134,10,0.3), transparent)" }}
      />
    </div>
  );
}
