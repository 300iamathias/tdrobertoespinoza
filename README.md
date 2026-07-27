# Roberto Espinoza — Tarjeta Digital Premium

Tarjeta digital profesional para **Roberto Espinoza**, Periodista Profesional.
Diseño dark premium con líneas doradas animadas, quote animado, QR code, vCard y PWA.

> *"La excelencia es mi estándar, la verdad es mi misión y la palabra es mi herramienta."*

---

## Stack Tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| **Next.js** | 16.1.3 (App Router, Turbopack) | Framework React |
| **TypeScript** | 5 | Lenguaje |
| **Tailwind CSS** | 4 | Estilos |
| **shadcn/ui** | New York | Componentes UI |
| **Lucide React** | 0.525 | Iconografía |
| **qrcode** | 1.5.4 | Generación de QR |
| **sharp** | 0.34.3 | Procesamiento de imágenes |

---

## Características

### Diseño (estilo José Coello)
- Fondo dark (`#0A0A0A`) con **líneas doradas SVG animadas** que fluyen diagonalmente
- Foto circular con **borde dorado glow animado** + **dot verde "available" pulsante** + **badge verificado dorado**
- Nombre con gradient dorado + título `✦ Periodista Profesional ✦`
- **Quote animado** con efecto marquee scrolling horizontal
- Tipografía Geist Sans (Google Fonts)
- Paleta: black + dorado (`#FFD700`) + white = prestigio

### Funcionalidad
- **9 botones de contacto**: WhatsApp (primary verde), Llamar, Email, Web, LinkedIn, Instagram, Twitter/X, TikTok, Facebook
- **Botón "Guardar contacto"** que descarga vCard 3.0 (`.vcf`) vía `/api/vcard`
- **QR code** que apunta a `https://respinoza.jimbra.net` con esquinas doradas decorativas
- **7 iconos sociales** rounded-square con hover dorado
- **6 servicios** con iconos en grid responsivo
- Sección **"Sobre Mí"** con biografía profesional
- **PWA instalable** (manifest + iconos 192/512)
- **Footer sticky** sin marca de agua (plan premium)

### Datos del cliente
| Campo | Valor |
|---|---|
| **Nombre** | Roberto Espinoza |
| **Profesión** | Periodista Profesional |
| **Celular** | 0980059867 (+593 98 005 9867) |
| **Ubicación** | Guayaquil, Ecuador |
| **Dominio** | respinoza.jimbra.net |
| **QR apunta a** | https://respinoza.jimbra.net |

---

## Instalación

### Requisitos
- **Node.js** 18.18+ o **Bun** 1.1+
- npm, pnpm o bun

### Pasos

```bash
# 1. Instalar dependencias
bun install
# o
npm install

# 2. Iniciar en modo desarrollo
bun run dev
# o
npm run dev

# 3. Abrir http://localhost:3000
```

### Scripts disponibles

```bash
bun run dev      # Servidor de desarrollo (puerto 3000)
bun run build    # Build de producción
bun run start    # Servidor de producción
bun run lint     # ESLint
```

---

## Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx                  # Página principal (tarjeta digital)
│   ├── layout.tsx                # Root layout + metadata SEO/PWA
│   ├── globals.css               # Tailwind + animaciones CSS
│   └── api/
│       └── vcard/
│           └── route.ts          # Endpoint vCard (.vcf)
├── components/
│   └── card/
│       ├── AnimatedBackground.tsx  # Líneas doradas SVG animadas
│       ├── AnimatedQuote.tsx       # Quote con marquee scrolling
│       ├── ProfileHeader.tsx       # Foto + nombre + título + dot verde
│       ├── LinkButton.tsx          # Botones de contacto
│       ├── ServicesSection.tsx     # Grid de servicios
│       ├── QRCodeSection.tsx       # QR code con esquinas doradas
│       ├── SocialIcons.tsx         # Iconos sociales rounded-square
│       ├── SaveContactButton.tsx   # Descarga vCard
│       ├── AboutSection.tsx        # Biografía
│       └── Footer.tsx              # Footer sticky
├── data/
│   └── card.ts                    # Configuración central (editar aquí)
└── public/
    ├── manifest.json              # PWA manifest
    └── images/
        ├── roberto-profile-square.jpg  # Foto de perfil
        ├── icon-192.png               # Icono PWA 192x192
        └── icon-512.png               # Icono PWA 512x512
```

---

## Personalización

Toda la configuración está centralizada en **`src/data/card.ts`**.

### Cambiar datos de contacto
```typescript
// src/data/card.ts
export const cardConfig = {
  name: "Roberto Espinoza",
  whatsapp: "0980059867",
  email: "roberto.espinoza@periodista.ec",
  // ...editar aquí
}
```

### Actualizar links de redes sociales
Actualmente son **placeholders**. Reemplazar con los reales en `cardConfig.links` y `cardConfig.social`:

```typescript
social: {
  linkedin: "https://linkedin.com/in/roberto-espinoza",  // ← reemplazar
  instagram: "https://instagram.com/roberto.espinoza",   // ← reemplazar
  twitter: "https://twitter.com/respinoza",              // ← reemplazar
  tiktok: "https://tiktok.com/@roberto.espinoza",        // ← reemplazar
  facebook: "https://facebook.com/roberto.espinoza.periodista", // ← reemplazar
},
```

### Cambiar la foto de perfil
Reemplazar `public/images/roberto-profile-square.jpg` (recomendado: 623x623px, cuadrada, centrada en el rostro).

### Cambiar el QR
El QR apunta a `cardConfig.qrUrl` (actualmente `https://respinoza.jimbra.net`). Editar en `card.ts`.

### Cambiar colores
Editar `cardConfig.colors` y las variables CSS en `globals.css`.

---

## API

### `GET /api/vcard`
Devuelve una vCard 3.0 (`.vcf`) para guardar el contacto.

**Response:**
- `Content-Type: text/vcard; charset=utf-8`
- `Content-Disposition: attachment; filename="roberto-espinoza.vcf"`

**Contenido:**
```
BEGIN:VCARD
VERSION:3.0
FN:Roberto Espinoza
ORG:Periodista Profesional
TITLE:Periodista / Comunicador Estratégico
TEL;TYPE=CELL,VOICE:+593980059867
EMAIL;TYPE=INTERNET:roberto.espinoza@periodista.ec
URL:https://respinoza.jimbra.net
ADR;TYPE=WORK:;;;Guayaquil;Guayas;EC
END:VCARD
```

---

## Animaciones CSS

| Animación | Uso | Duración |
|---|---|---|
| `flow1` - `flow4` | Líneas doradas del fondo | 7-12s |
| `marquee` | Quote scrolling horizontal | 22s |
| `pulse-dot` | Dot verde "available" | 2s |
| `shimmer` | Badge verificado + partículas | 3s |
| `gold-glow` | Glow del borde de la foto | 3.5s |
| `fade-up` | Entrada de secciones | 0.6s |

---

## Responsive Design

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile | 375px+ | 1 columna, padding 4 |
| Tablet | 768px+ | Servicios 2 columnas |
| Desktop | 1024px+ | Max-width 448px centrado |

Mobile-first con touch targets mínimos de 44px.

---

## SEO y PWA

- **Metadata** completa: title, description, keywords, OpenGraph, Twitter Cards
- **Manifest.json** para instalación como app
- **Iconos** 192x192 y 512x512 (any + maskable)
- **Theme color** `#0A0A0A`
- **Lang** `es-EC`
- **Standalone display**

---

## Despliegue

### Vercel (recomendado)
```bash
npm i -g vercel
vercel
```

### Otros (Netlify, Railway, etc.)
```bash
bun run build
bun run start
```

---

## Pendientes (esperando confirmación del cliente)

- [ ] Links reales de redes sociales (LinkedIn, Instagram, Twitter, TikTok, Facebook)
- [ ] Email profesional real
- [ ] Blog/sitio web real (si tiene)
- [ ] Confirmar quote/motto final
- [ ] Confirmar lista de servicios final

---

## Versión

**v2.0** — Estilo José Coello + Quote Animado + QR Code

---

## Licencia

Propietaria. © Roberto Espinoza. Todos los derechos reservados.

Desarrollado por **Jimbra Consultores**.
