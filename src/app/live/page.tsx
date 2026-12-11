import type { Metadata } from "next";
import { PaginaRedirecionamento } from "@/components/PaginaRedirecionamento";
import { natal } from "@/config/evento";

export const metadata: Metadata = {
  title: "Lives de aquecimento",
  robots: { index: false, follow: false },
};

export default function LivePage() {
  return (
    <PaginaRedirecionamento
      destino={natal.canalYoutube}
      evento="live_acesso"
      nome="live"
    />
  );
}
