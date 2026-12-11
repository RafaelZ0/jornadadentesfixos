import type { Metadata } from "next";
import { Suspense } from "react";
import { ConteudoGrupo } from "@/components/obrigado/ConteudoGrupo";
import { EventoLead } from "@/components/obrigado/EventoLead";
import { TituloObrigado } from "@/components/obrigado/TituloObrigado";

export const metadata: Metadata = {
  title: "Cadastro recebido",
  robots: { index: false, follow: false },
};

export default function ObrigadoPage() {
  return (
    <>
      <Suspense>
        <EventoLead />
      </Suspense>
      <ConteudoGrupo topo={<TituloObrigado />} />
    </>
  );
}
