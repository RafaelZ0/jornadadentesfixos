import Image from "next/image";
import type { ReactNode } from "react";
import { AvisoSeguranca } from "@/components/obrigado/AvisoSeguranca";
import { BotaoGrupo } from "@/components/obrigado/BotaoGrupo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { evento, natal } from "@/config/evento";

export function ConteudoGrupo({ topo }: { topo: ReactNode }) {
  return (
    <>
      <Section className="pt-6 pb-12 md:pt-14">
        <Container largura="texto" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-4">
            <Image
              src="/images/natal-do-sorriso-grupo.webp"
              alt=""
              width={80}
              height={80}
              className="size-20 rounded-full object-cover"
            />
            {topo}
          </div>
          <Text>Entre no grupo para receber os avisos sobre o Natal do Sorriso.</Text>
          <BotaoGrupo />
          <Text>
            {natal.confirmacao} Para falar com a clínica, chame no{" "}
            <a href={natal.whatsappUrl} className="font-bold whitespace-nowrap text-accent underline underline-offset-4">
              {evento.whatsapp.clinicaExibicao}
            </a>.
          </Text>
          <Text>Já está no grupo? Basta chamar a clínica para combinar o dia da visita.</Text>
        </Container>
      </Section>
      <Section fundo="suave">
        <Container largura="texto">
          <AvisoSeguranca />
        </Container>
      </Section>
    </>
  );
}
