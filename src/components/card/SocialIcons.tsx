"use client";

import Link from "next/link";
import * as Icons from "lucide-react";
import { cardConfig } from "@/data/card";

/**
 * SocialIcons
 * Iconos sociales redondos cuadrados (rounded-square) estilo José Coello.
 * Fondo oscuro con símbolo blanco, hover dorado.
 */
export function SocialIcons() {
  const socials = [
    { name: "LinkedIn", url: cardConfig.social.linkedin, icon: "Linkedin" },
    { name: "Instagram", url: cardConfig.social.instagram, icon: "Instagram" },
    { name: "Twitter", url: cardConfig.social.twitter, icon: "Twitter" },
    { name: "TikTok", url: cardConfig.social.tiktok, icon: "Music" },
    { name: "Facebook", url: cardConfig.social.facebook, icon: "Facebook" },
    { name: "Email", url: `mailto:${cardConfig.email}`, icon: "Mail" },
    { name: "Web", url: cardConfig.website, icon: "Globe" },
  ];

  return (
    <section className="w-full">
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#FFD700]/60" />
        <h2 className="text-sm uppercase tracking-[0.25em] text-[#FFD700] font-bold">
          Redes Sociales
        </h2>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#FFD700]/60" />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {socials.map((s) => {
          const Icon = (Icons as Record<string, Icons.LucideIcon>)[s.icon];
          return (
            <Link
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              title={s.name}
              className="group relative flex h-11 w-11 items-center justify-center rounded-xl gold-border text-white/80 hover:text-[#0A0A0A] transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
              style={{
                background: "rgba(255, 255, 255, 0.04)",
                backdropFilter: "blur(8px)",
              }}
            >
              {/* Fill dorado en hover */}
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#B8860B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {Icon && (
                <Icon className="relative w-[18px] h-[18px]" strokeWidth={2} />
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
