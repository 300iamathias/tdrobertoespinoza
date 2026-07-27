"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import * as Icons from "lucide-react";
import type { LinkItem } from "@/data/card";

type LinkButtonProps = {
  link: LinkItem;
  index: number;
};

/**
 * LinkButton
 * Botón de enlace de la tarjeta. WhatsApp es primary (verde), los demás son
 * oscuros con borde dorado sutil, estilo José Coello.
 */
export function LinkButton({ link, index }: LinkButtonProps) {
  // Resolver icono dinámicamente desde lucide-react
  const Icon = (Icons as Record<string, Icons.LucideIcon>)[link.icon] ?? Icons.Link;

  if (link.primary) {
    return (
      <Link
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 w-full overflow-hidden rounded-xl px-4 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.99]"
        style={{
          background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
          boxShadow: "0 8px 24px -8px rgba(37, 211, 102, 0.5)",
        }}
      >
        {/* Brillo animado en hover */}
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
          <Icon className="w-5 h-5" strokeWidth={2.2} />
        </span>
        <span className="relative flex-1 text-left">
          <span className="block text-base leading-tight">{link.label}</span>
          {link.description && (
            <span className="block text-xs text-white/80 font-normal mt-0.5">
              {link.description}
            </span>
          )}
        </span>
        <ArrowUpRight className="relative w-5 h-5 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </Link>
    );
  }

  return (
    <Link
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center gap-3 w-full rounded-xl px-4 py-3 font-medium text-white/90 transition-all duration-300 hover:scale-[1.02] active:scale-[0.99] gold-border"
      style={{
        background: "rgba(255, 255, 255, 0.04)",
        backdropFilter: "blur(8px)",
      }}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFD700]/10 text-[#FFD700] group-hover:bg-[#FFD700]/20 transition-colors">
        <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
      </span>
      <span className="flex-1 text-left">
        <span className="block text-sm leading-tight">{link.label}</span>
        {link.description && (
          <span className="block text-[11px] text-white/45 font-normal mt-0.5 truncate">
            {link.description}
          </span>
        )}
      </span>
      <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-[#FFD700] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
    </Link>
  );
}
