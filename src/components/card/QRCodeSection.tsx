"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { ScanLine, ExternalLink } from "lucide-react";
import { cardConfig } from "@/data/card";

/**
 * QRCodeSection
 * Genera un QR code que apunta a https://respinoza.jimbra.net
 * Estilo glass con dorado, replicando el premium look de José Coello.
 */
export function QRCodeSection() {
  const [qrUrl, setQrUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    QRCode.toDataURL(cardConfig.qrUrl, {
      width: 400,
      margin: 1,
      color: { dark: "#0A0A0A", light: "#FFFFFF" },
      errorCorrectionLevel: "H",
    }).then(setQrUrl);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cardConfig.qrUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  return (
    <section className="w-full">
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#FFD700]/60" />
        <h2 className="text-sm uppercase tracking-[0.25em] text-[#FFD700] font-bold">
          {cardConfig.qrLabel}
        </h2>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#FFD700]/60" />
      </div>

      <div
        className="relative rounded-2xl p-5 text-center gold-border overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,215,0,0.06) 0%, rgba(255,255,255,0.03) 100%)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Marco dorado decorativo alrededor del QR */}
        <div className="relative inline-block p-3 rounded-xl bg-white">
          {/* Esquinas decorativas doradas */}
          <span className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#FFD700] rounded-tl-md" />
          <span className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-[#FFD700] rounded-tr-md" />
          <span className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-[#FFD700] rounded-bl-md" />
          <span className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#FFD700] rounded-br-md" />

          {qrUrl ? (
            <img
              src={qrUrl}
              alt={`QR code de ${cardConfig.name}`}
              className="w-44 h-44 md:w-48 md:h-48 rounded-md"
            />
          ) : (
            <div className="w-44 h-44 md:w-48 md:h-48 flex items-center justify-center bg-gray-100 rounded-md animate-pulse">
              <ScanLine className="w-8 h-8 text-gray-400" />
            </div>
          )}
        </div>

        <p className="mt-4 text-white/90 text-sm font-medium">
          Escanea y accede a mi perfil digital
        </p>
        <p className="mt-1 text-[#FFD700]/80 text-xs font-mono">
          {cardConfig.websiteDisplay}
        </p>

        <div className="mt-4 flex flex-col sm:flex-row gap-2 justify-center">
          <a
            href={cardConfig.qrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#0A0A0A] bg-[#FFD700] hover:bg-[#FFE34D] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Abrir sitio
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-white/80 gold-border hover:bg-white/5 transition-colors"
          >
            {copied ? "¡Copiado!" : "Copiar URL"}
          </button>
        </div>
      </div>
    </section>
  );
}
