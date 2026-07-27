"use client";

import { useState } from "react";
import { Download, X, FileArchive, Github, Info } from "lucide-react";

/**
 * DevDownloadButton
 * Botón flotante de desarrollo (NO es parte de la tarjeta del cliente).
 * Permite al equipo descargar el código fuente v2 en ZIP para subir a Git.
 * Se elimina antes de desplegar a producción.
 */
export function DevDownloadButton() {
  const [open, setOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  return (
    <div className="fixed top-4 right-4 z-[9999] flex flex-col items-end gap-2 print:hidden">
      {/* Panel desplegable */}
      {open && (
        <div
          className="mb-2 w-[300px] max-w-[calc(100vw-2rem)] rounded-2xl p-4 shadow-2xl animate-fade-up"
          style={{
            background: "linear-gradient(160deg, #1A1A2E 0%, #0A0A0A 100%)",
            border: "2px solid #FFD700",
            backdropFilter: "blur(12px)",
            boxShadow: "0 20px 60px -10px rgba(0,0,0,0.8), 0 0 30px rgba(255,215,0,0.3)",
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFD700] text-[#0A0A0A]">
                <FileArchive className="w-5 h-5" strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-white text-sm font-bold leading-tight">
                  Código fuente v2
                </p>
                <p className="text-[#FFD700] text-[11px] leading-tight font-semibold">
                  620 KB · 101 archivos · Listo para Git
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/40 hover:text-white transition-colors p-1"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5 mb-3 text-[11px] text-white/60">
            <p className="flex items-start gap-1.5">
              <Info className="w-3 h-3 mt-0.5 text-[#FFD700] shrink-0" />
              <span>
                ZIP completo del proyecto. Excluye{" "}
                <code className="text-[#FFD700]">node_modules</code>,{" "}
                <code className="text-[#FFD700]">.next</code> y{" "}
                <code className="text-[#FFD700]">.env</code>.
              </span>
            </p>
          </div>

          {/* Botón descargar ZIP */}
          <a
            href="/roberto-espinoza-tarjeta-digital-v2.zip"
            download="roberto-espinoza-tarjeta-digital-v2.zip"
            onClick={() => setDownloaded(true)}
            className="group flex items-center justify-center gap-2 w-full rounded-lg px-3 py-3 mb-2 text-sm font-bold text-[#0A0A0A] transition-all hover:scale-[1.02]"
            style={{
              background:
                "linear-gradient(135deg, #FFD700 0%, #FFF4B0 50%, #FFD700 100%)",
              boxShadow: "0 4px 12px -2px rgba(255,215,0,0.5)",
            }}
          >
            <Download className="w-4 h-4" strokeWidth={2.5} />
            {downloaded ? "¡Descarga iniciada!" : "⬇ Descargar ZIP v2"}
          </a>

          {/* Comando para Git */}
          <div className="rounded-lg bg-black/50 border border-[#FFD700]/20 p-2.5">
            <p className="text-[10px] text-[#FFD700]/70 mb-1 font-mono font-semibold">
              # Subir a Git:
            </p>
            <code className="text-[10px] text-green-400 font-mono leading-relaxed block">
              git init && git add .<br />
              git commit -m &quot;v2.0&quot;
            </code>
          </div>

          <p className="mt-2 text-[10px] text-white/30 text-center">
            🔧 Herramienta dev — eliminar antes de producción
          </p>
        </div>
      )}

      {/* Botón flotante principal — GRANDE y visible */}
      <button
        onClick={() => setOpen(!open)}
        className="group relative flex items-center gap-2 rounded-full px-5 py-3 shadow-2xl transition-all hover:scale-105 active:scale-95 font-bold"
        style={{
          background: "linear-gradient(135deg, #FFD700 0%, #B8860B 100%)",
          boxShadow:
            "0 8px 24px -4px rgba(255, 215, 0, 0.7), 0 0 0 3px rgba(255,215,0,0.2)",
          animation: "pulse-dot 2s ease-in-out infinite",
        }}
        aria-label="Descargar código fuente ZIP v2"
      >
        <span className="absolute inset-0 rounded-full bg-[#FFD700] opacity-50 animate-ping" />
        {downloaded ? (
          <Github className="relative w-5 h-5 text-[#0A0A0A]" strokeWidth={2.5} />
        ) : (
          <Download className="relative w-5 h-5 text-[#0A0A0A] group-hover:animate-bounce" strokeWidth={2.5} />
        )}
        <span className="relative text-[#0A0A0A] text-sm">
          {downloaded ? "¡Listo!" : "⬇ Bajar ZIP v2"}
        </span>
      </button>
    </div>
  );
}
