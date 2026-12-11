import Image from "next/image";
import { connection } from "next/server";
import { Suspense } from "react";
import { BarraFixaInscricao } from "@/components/BarraFixaInscricao";
import { LeadForm } from "@/components/LeadForm";
import { EventoInteresse } from "@/components/rastreamento/EventoInteresse";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { evento, inscricaoNatalAberta, natal } from "@/config/evento";
import { qualificacaoNatalAtiva } from "@/config/qualificacao-natal";
import { horaDaVisita } from "@/lib/replay";

function HeroNatal({ agora }: { agora: number }) {
  const aberto = inscricaoNatalAberta(agora);
  const terminou = agora >= natal.fimEvento;

  return (
    <section className="bg-paper pt-5 pb-12 md:pt-14 md:pb-16">
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-x-14 md:gap-y-8">
        <div className="flex flex-col gap-3 md:gap-5">
          <Heading nivel={1} tamanho="hero">{natal.nome}</Heading>
          <Text tipo="abertura" className="font-display font-semibold">
            Dias {natal.datas}
          </Text>
          <Text>Presencial, no {evento.clinica.nome}.</Text>
          {aberto && (
            <Text>
              Cadastre-se para combinar a sua visita e conhecer pessoalmente uma
              condição especial de Natal que nunca fizemos.
            </Text>
          )}
          {terminou && <Text>O evento presencial foi realizado nos dias 17 e 18 de dezembro.</Text>}
          {terminou && agora < natal.fimAcompanhamento && (
            <Text>
              Entre 19 e 23 de dezembro, nossa equipe retorna a quem pediu ou
              combinou o acompanhamento durante a visita.
            </Text>
          )}
        </div>

        <div id="inscricao" className="scroll-mt-4 flex flex-col gap-4 rounded-card border border-edge bg-surface p-4 md:col-start-2 md:row-span-2 md:row-start-1 md:self-start md:p-7">
          {aberto ? (
            <>
              <Text>{natal.confirmacao}</Text>
              <LeadForm chamada="Cadastre-se até 16 de dezembro" principal qualificacaoAtiva={qualificacaoNatalAtiva()} />
              <Text tipo="apoio">
                Já está no grupo?{" "}
                <a className="font-bold text-accent underline underline-offset-4" href={natal.whatsappUrl}>
                  Chame a clínica no WhatsApp para combinar o dia.
                </a>
              </Text>
            </>
          ) : (
            <>
              {!terminou && <Text>{natal.confirmacao}</Text>}
              <Button href={natal.whatsappUrl} className="sm:w-full!">
                {terminou ? "Fale com a equipe pelo WhatsApp" : natal.chamadaDisponibilidade}
              </Button>
            </>
          )}
        </div>

        {aberto && <Image
          src="/images/natal-do-sorriso.webp"
          alt="Folder oficial do Natal do Sorriso com o Dr. Pablo Santos"
          width={900}
          height={1125}
          sizes="(min-width: 768px) 580px, calc(100vw - 40px)"
          className="h-auto w-full max-w-lg rounded-card"
        />}
      </Container>
    </section>
  );
}

function ProgramacaoNatal({ agora }: { agora: number }) {
  return (
    <Section fundo="suave">
      <Container className="grid gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
        <div className="flex flex-col gap-4">
          <Heading nivel={2}>Lives de aquecimento</Heading>
          <Text>Às 19h30, no YouTube.</Text>
          <a className="font-bold text-accent underline underline-offset-4" href={natal.canalYoutube}>
            Ver as lives e gravações no YouTube
          </a>
        </div>
        <ul className="divide-y divide-rule border-y border-rule">
          {natal.lives.map((live) => (
            <li key={live.data} className="grid gap-1 py-4 sm:grid-cols-[minmax(11rem,2fr)_3fr] sm:gap-5">
              <div>
                <Text className="font-bold">{live.rotulo}</Text>
                <Text tipo="apoio">
                  {"inicio" in live && agora < live.inicio ? "Próxima live" : "No canal do YouTube"}
                </Text>
              </div>
              <Text>
                {"url" in live ? (
                  <a className="font-bold text-accent underline underline-offset-4" href={live.url}>
                    {live.tema}
                  </a>
                ) : live.tema}
              </Text>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

async function NatalDoSorriso() {
  await connection();
  const agora = horaDaVisita();

  return (
    <>
      <EventoInteresse />
      <HeroNatal agora={agora} />

      <Section id="visita" fundo="destaque">
        <Container largura="texto" className="flex flex-col gap-5">
          <Heading nivel={2}>Como funciona a visita</Heading>
          <Text>
            Nos dias 17 e 18 de dezembro, nossa equipe recebe você na clínica.
            A avaliação acontece conforme a agenda e a condição especial de Natal
            é apresentada pessoalmente, de forma individual.
          </Text>
          <Text>
            <strong>Endereço</strong><br />
            {natal.local}
          </Text>
          {agora < natal.fimEvento && <Text>{natal.confirmacao}</Text>}
        </Container>
      </Section>

      <ProgramacaoNatal agora={agora} />
      {inscricaoNatalAberta(agora) && <BarraFixaInscricao />}
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-svh" aria-hidden="true" />}>
      <NatalDoSorriso />
    </Suspense>
  );
}
