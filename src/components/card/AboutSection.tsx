"use client";

import { Quote } from "lucide-react";
import { cardConfig } from "@/data/card";

/**
 * AboutSection
 * Breve biografía de Roberto — refuerza credibilidad y autoridad.
 */
export function AboutSection() {
  return (
    <section className="w-full">
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#FFD700]/60" />
        <h2 className="text-sm uppercase tracking-[0.25em] text-[#FFD700] font-bold">
          Sobre Mí
        </h2>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#FFD700]/60" />
      </div>

      <div
        className="relative rounded-2xl p-5 gold-border"
        style={{
          background: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Quote className="absolute top-3 left-3 w-6 h-6 text-[#FFD700]/20" />
        <div className="space-y-2.5 pl-8">
          {cardConfig.about.map((line, i) => (
            <p key={i} className="text-sm text-white/75 leading-relaxed">
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
