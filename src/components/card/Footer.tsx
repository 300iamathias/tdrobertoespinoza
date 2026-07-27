"use client";

import Link from "next/link";
import { Newspaper, Building2, ExternalLink } from "lucide-react";
import { cardConfig } from "@/data/card";

/**
 * Footer
 * Footer sticky pegado al bottom.
 * Incluye atribución "Hecho por Jimbra" con link a jimbra.net.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-auto w-full border-t gold-border"
      style={{
        background: "rgba(0, 0, 0, 0.55)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="mx-auto max-w-md px-4 py-4 flex flex-col items-center gap-3 text-center">
        {/* Info del cliente */}
        <div className="flex items-center gap-2 text-white/70">
          <Newspaper className="w-4 h-4 text-[#FFD700]" />
          <span className="text-xs font-semibold tracking-wide">
            {cardConfig.name}
          </span>
          <span className="text-white/30">•</span>
          <span className="text-xs text-white/50">{cardConfig.profession}</span>
        </div>

        {/* Atribución Jimbra — clickable */}
        <Link
          href="https://jimbra.net"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all hover:scale-105"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,215,0,0.12) 0%, rgba(255,215,0,0.04) 100%)",
            border: "1px solid rgba(255,215,0,0.25)",
          }}
          title="Visitar jimbra.net"
        >
          <Building2 className="w-3.5 h-3.5 text-[#FFD700]" />
          <span className="text-[11px] text-white/70 group-hover:text-white transition-colors">
            Hecho por
          </span>
          <span className="text-[11px] font-bold text-[#FFD700] group-hover:text-[#FFF4B0] transition-colors">
            Jimbra
          </span>
          <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-[#FFD700] transition-colors" />
        </Link>

        {/* Link directo jimbra.net */}
        <Link
          href="https://jimbra.net"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] text-white/40 hover:text-[#FFD700] transition-colors font-mono"
        >
          www.jimbra.net
        </Link>

        {/* Copyright */}
        <p className="text-[10px] text-white/30">
          © {year} {cardConfig.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
