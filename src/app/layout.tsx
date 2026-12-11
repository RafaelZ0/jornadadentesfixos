import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Literata } from "next/font/google";
import { AvisoCookies } from "@/components/AvisoCookies";
import { CapturaOrigem } from "@/components/CapturaOrigem";
import { Footer } from "@/components/Footer";
import { GoogleTagManager } from "@/components/rastreamento/GoogleTagManager";
import { GoogleTagManagerNoscript } from "@/components/rastreamento/GoogleTagManagerNoscript";
import { evento, natal } from "@/config/evento";
import "./globals.css";

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const descricao = `${natal.nome}, dias ${natal.datas}, presencial, no ${evento.clinica.nome}. ${natal.confirmacao}`;

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : new URL(`https://${evento.dominioProducao}`),
  title: { default: natal.nome, template: `%s | ${natal.nome}` },
  description: descricao,
  openGraph: {
    title: natal.nome,
    description: descricao,
    siteName: natal.nome,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#23413a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${literata.variable} ${atkinson.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <GoogleTagManagerNoscript />
        <main className="flex-1">{children}</main>
        <Footer />
        <CapturaOrigem />
        <GoogleTagManager />
        <AvisoCookies />
        {/* Web Analytics da Vercel: conta visitas sem cookies. Precisa estar ligado no painel. */}
        <Analytics />
      </body>
    </html>
  );
}
