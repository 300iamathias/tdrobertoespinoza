"use client";

import * as Icons from "lucide-react";
import { cardConfig } from "@/data/card";

/**
 * ServicesSection
 * Lista de servicios que ofrece Roberto con iconos dorados.
 * Layout en grid de 2 columnas en desktop, 1 en móvil.
 */
export function ServicesSection() {
  return (
    <section className="w-full">
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#FFD700]/60" />
        <h2 className="text-sm uppercase tracking-[0.25em] text-[#FFD700] font-bold">
          Mis Servicios
        </h2>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#FFD700]/60" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cardConfig.services.map((service, i) => {
          const Icon =
            (Icons as Record<string, Icons.LucideIcon>)[service.icon] ??
            Icons.CheckCircle2;
          return (
            <div
              key={i}
              className="group relative flex items-start gap-3 rounded-xl p-3.5 transition-all duration-300 hover:translate-y-[-2px] gold-border"
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                backdropFilter: "blur(8px)",
              }}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFD700]/10 text-[#FFD700] group-hover:bg-[#FFD700]/20 group-hover:scale-110 transition-all">
                <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-white leading-tight">
                  {service.title}
                </h3>
                <p className="text-[11px] text-white/50 mt-1 leading-snug">
                  {service.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
