"use client";

import { useState } from "react";
import { Download, Check } from "lucide-react";

/**
 * SaveContactButton
 * Descarga una vCard (.vcf) para guardar el contacto de Roberto en el celular.
 * Usa un <a href="/api/vcard" download> directo — más confiable que fetch en
 * todos los navegadores (móvil y desktop) y no requiere JS para funcionar.
 */
export function SaveContactButton() {
  const [done, setDone] = useState(false);

  const handleClick = () => {
    // El navegador descarga el .vcf automáticamente por el atributo download.
    // Marcamos visualmente como "guardado" tras un pequeño delay.
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  };

  return (
    <a
      href="/api/vcard"
      download="roberto-espinoza.vcf"
      onClick={handleClick}
      className="group relative flex items-center justify-center gap-2.5 w-full rounded-xl px-4 py-3.5 font-semibold text-[#0A0A0A] transition-all duration-300 hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
      style={{
        background: "linear-gradient(135deg, #FFD700 0%, #FFF4B0 50%, #FFD700 100%)",
        boxShadow: "0 8px 24px -8px rgba(255, 215, 0, 0.5)",
      }}
    >
      {/* Brillo animado */}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-xl" />
      <span className="relative flex items-center gap-2">
        {done ? (
          <Check className="w-5 h-5" strokeWidth={2.5} />
        ) : (
          <Download className="w-5 h-5" strokeWidth={2.5} />
        )}
        <span>
          {done ? "¡Contacto guardado!" : "Guardar contacto"}
        </span>
      </span>
    </a>
  );
}
