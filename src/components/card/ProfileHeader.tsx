"use client";

import Image from "next/image";
import { BadgeCheck, MapPin } from "lucide-react";
import { cardConfig } from "@/data/card";

/**
 * ProfileHeader
 * Cabecera de la tarjeta: foto circular + dot verde + nombre + título ✦ + ubicación.
 * Estilo José Coello.
 */
export function ProfileHeader() {
  return (
    <header className="flex flex-col items-center text-center pt-2">
      {/* Foto de perfil circular con dot verde y borde dorado */}
      <div className="relative mb-5">
        {/* Halo dorado exterior */}
        <div
          className="absolute -inset-3 rounded-full blur-md opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(255,215,0,0.4) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Contenedor de la foto con borde dorado */}
        <div
          className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden animate-gold-glow"
          style={{
            border: "3px solid #FFD700",
            boxShadow:
              "0 0 0 4px rgba(255,215,0,0.15), 0 8px 30px rgba(0,0,0,0.5)",
            background: "#1A1A2E",
          }}
        >
          <Image
            src={cardConfig.profileImage}
            alt={cardConfig.profileImageAlt}
            width={144}
            height={144}
            className="w-full h-full object-cover object-top"
            priority
            unoptimized
          />
        </div>

        {/* Dot verde "available" pulsante */}
        <div className="absolute bottom-1 right-1 z-10">
          <span className="relative flex">
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-500/70 animate-ping" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-[#0A0A0A] animate-pulse-dot" />
          </span>
        </div>

        {/* Badge verificado dorado */}
        <div
          className="absolute -top-1 -right-1 z-10 w-8 h-8 rounded-full bg-gradient-to-br from-[#FFD700] to-[#B8860B] flex items-center justify-center shadow-lg animate-shimmer"
          title="Periodista verificado"
        >
          <BadgeCheck className="w-5 h-5 text-[#0A0A0A]" strokeWidth={2.5} />
        </div>
      </div>

      {/* Nombre */}
      <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
        {cardConfig.firstName}{" "}
        <span className="text-gold-gradient">{cardConfig.lastName}</span>
      </h1>

      {/* Título con stars doradas */}
      <p className="mt-2 text-[#FFD700] font-semibold text-sm md:text-base tracking-wide">
        {cardConfig.title}
      </p>

      {/* Ubicación + estado */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-white/60">
        <span className="inline-flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-[#FFD700]/80" />
          {cardConfig.location}
        </span>
        <span className="text-white/30">•</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-500/70 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          Disponible para proyectos
        </span>
      </div>
    </header>
  );
}
