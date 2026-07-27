import { AnimatedBackground } from "@/components/card/AnimatedBackground";
import { ProfileHeader } from "@/components/card/ProfileHeader";
import { AnimatedQuote } from "@/components/card/AnimatedQuote";
import { LinkButton } from "@/components/card/LinkButton";
import { ServicesSection } from "@/components/card/ServicesSection";
import { QRCodeSection } from "@/components/card/QRCodeSection";
import { SocialIcons } from "@/components/card/SocialIcons";
import { SaveContactButton } from "@/components/card/SaveContactButton";
import { AboutSection } from "@/components/card/AboutSection";
import { Footer } from "@/components/card/Footer";
import { DevDownloadButton } from "@/components/card/DevDownloadButton";
import { cardConfig } from "@/data/card";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      {/* Fondo con líneas doradas animadas */}
      <AnimatedBackground />

      {/* Contenido principal */}
      <main className="relative z-10 flex-1 w-full">
        <div className="mx-auto w-full max-w-md px-4 pt-8 pb-10 flex flex-col gap-7">
          {/* Tarjeta principal glass */}
          <div
            className="relative rounded-3xl p-6 md:p-7 overflow-hidden animate-fade-up"
            style={{
              background:
                "linear-gradient(160deg, rgba(26, 26, 46, 0.7) 0%, rgba(10, 10, 10, 0.85) 100%)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 215, 0, 0.15)",
              boxShadow:
                "0 20px 60px -20px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 215, 0, 0.05) inset",
            }}
          >
            {/* Brillo dorado superior */}
            <div
              className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-32 rounded-full blur-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(255, 215, 0, 0.18) 0%, transparent 70%)",
              }}
            />

            {/* Header: foto + nombre + título */}
            <ProfileHeader />

            {/* Quote animado */}
            <div className="mt-6">
              <AnimatedQuote />
            </div>

            {/* Botón guardar contacto */}
            <div className="mt-6">
              <SaveContactButton />
            </div>
          </div>

          {/* Sección de links */}
          <section
            className="w-full animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#FFD700]/60" />
              <h2 className="text-sm uppercase tracking-[0.25em] text-[#FFD700] font-bold">
                Contáctame
              </h2>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#FFD700]/60" />
            </div>
            <div className="flex flex-col gap-2.5">
              {cardConfig.links.map((link, i) => (
                <LinkButton key={i} link={link} index={i} />
              ))}
            </div>
          </section>

          {/* Sobre mí */}
          <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <AboutSection />
          </div>

          {/* Servicios */}
          <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <ServicesSection />
          </div>

          {/* QR Code */}
          <div className="animate-fade-up" style={{ animationDelay: "0.25s" }}>
            <QRCodeSection />
          </div>

          {/* Redes sociales */}
          <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <SocialIcons />
          </div>
        </div>
      </main>

      {/* Botón flotante de descarga (solo desarrollo) */}
      <DevDownloadButton />

      {/* Footer sticky */}
      <Footer />
    </div>
  );
}
