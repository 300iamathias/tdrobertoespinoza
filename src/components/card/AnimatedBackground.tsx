"use client";

/**
 * AnimatedBackground
 * Fondo oscuro con líneas doradas SVG animadas que fluyen diagonalmente.
 * Replica el estilo premium de la tarjeta de José Coello.
 */
export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Capa base — gradiente radial dark */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #16213E 0%, #0A0A0A 55%, #000000 100%)",
        }}
      />

      {/* Glow dorado superior */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255, 215, 0, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Líneas doradas animadas SVG */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* Línea 1 — dorada, diagonal, animada */}
        <path
          d="M-50,200 Q250,80 500,300 T1050,180"
          fill="none"
          stroke="#FFD700"
          strokeWidth="2"
          opacity="0.35"
          className="animate-flow1"
        />
        {/* Línea 2 — dorada más gruesa */}
        <path
          d="M-50,500 Q300,300 600,600 T1050,400"
          fill="none"
          stroke="#FFD700"
          strokeWidth="3"
          opacity="0.25"
          className="animate-flow2"
        />
        {/* Línea 3 — blanca, sutil */}
        <path
          d="M-50,720 Q400,520 700,820 T1050,600"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity="0.12"
          className="animate-flow3"
        />
        {/* Línea 4 — dorada fina */}
        <path
          d="M200,-50 Q400,400 600,200 T800,1050"
          fill="none"
          stroke="#FFD700"
          strokeWidth="1.5"
          opacity="0.18"
          className="animate-flow4"
        />
        {/* Línea 5 — dorada secundaria */}
        <path
          d="M-50,880 Q350,700 650,920 T1050,800"
          fill="none"
          stroke="#FFD700"
          strokeWidth="1.2"
          opacity="0.15"
          className="animate-flow1"
          style={{ animationDelay: "1.5s" }}
        />
        {/* Línea 6 — blanca secundaria */}
        <path
          d="M100,-50 Q300,400 500,300 T900,1050"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.8"
          opacity="0.08"
          className="animate-flow2"
          style={{ animationDelay: "2s" }}
        />

        {/* Particles doradas sutiles */}
        {[
          { cx: 120, cy: 180, r: 2, delay: "0s" },
          { cx: 880, cy: 240, r: 1.5, delay: "1.2s" },
          { cx: 320, cy: 760, r: 2.5, delay: "0.6s" },
          { cx: 720, cy: 880, r: 1.8, delay: "1.8s" },
          { cx: 560, cy: 420, r: 1.5, delay: "0.3s" },
          { cx: 200, cy: 540, r: 2, delay: "2.4s" },
        ].map((p, i) => (
          <circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r={p.r}
            fill="#FFD700"
            opacity="0.6"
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
            "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}
