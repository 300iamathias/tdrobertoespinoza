"use client";

/**
 * AnimatedBackground
 * Fondo oscuro limpio con glow dorado sutil y partículas mínimas.
 * Elegancia sin distracciones — el foco va a los botones y la foto.
 */
export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Capa base — negro profundo */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      {/* Degradado sutil azul-noche en la parte superior */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #16213E 0%, transparent 60%)",
        }}
      />

      {/* Glow dorado superior muy tenue */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255, 215, 0, 0.08) 0%, transparent 70%)",
        }}
      />

      {/* Partículas doradas mínimas — flotan muy lentamente */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {[
          { cx: 120, cy: 180, r: 1.5, delay: "0s", opacity: 0.4 },
          { cx: 880, cy: 240, r: 1, delay: "1.2s", opacity: 0.3 },
          { cx: 320, cy: 760, r: 1.2, delay: "0.6s", opacity: 0.35 },
          { cx: 720, cy: 880, r: 1, delay: "1.8s", opacity: 0.25 },
          { cx: 560, cy: 420, r: 1, delay: "0.3s", opacity: 0.3 },
          { cx: 200, cy: 540, r: 1.3, delay: "2.4s", opacity: 0.35 },
          { cx: 450, cy: 120, r: 1, delay: "1.5s", opacity: 0.2 },
          { cx: 780, cy: 650, r: 1.1, delay: "0.9s", opacity: 0.3 },
        ].map((p, i) => (
          <circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r={p.r}
            fill="#FFD700"
            opacity={p.opacity}
            className="animate-shimmer"
            style={{ animationDelay: p.delay }}
          />
        ))}
      </svg>

      {/* Vignette inferior para mejorar legibilidad */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.5) 100%)",
        }}
      />
    </div>
  );
}
