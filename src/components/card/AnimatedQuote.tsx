"use client";

import { cardConfig } from "@/data/card";

/**
 * AnimatedQuote
 * Quote/motto animado con efecto marquee (scrolling horizontal continuo).
 * Replica el estilo de la tarjeta de José Coello.
 */
export function AnimatedQuote() {
  const quote = cardConfig.quote;

  return (
    <div className="relative w-full overflow-hidden py-3">
      {/* Degradados laterales para efecto fade */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, #0A0A0A, transparent)",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to left, #0A0A0A, transparent)",
        }}
      />

      {/* Título de la sección */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="h-px w-8 bg-[#FFD700]/40" />
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#FFD700]/70 font-semibold">
          Mi Filosofía
        </span>
        <span className="h-px w-8 bg-[#FFD700]/40" />
      </div>

      {/* Marquee con el quote duplicado para scroll continuo */}
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="mx-8 text-white/90 italic text-lg md:text-xl font-light tracking-wide"
          >
            <span className="text-[#FFD700] mr-1">“</span>
            {quote}
            <span className="text-[#FFD700] ml-1">”</span>
            <span className="text-[#FFD700]/40 mx-6">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
