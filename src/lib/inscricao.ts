import type { Origem } from "@/lib/origem";
import type { RespostasNatal } from "@/config/qualificacao-natal";

export type Inscricao = Origem & {
  nome: string;
  whatsapp: string;
  /** Opcional: pode ir vazia. */
  cidade: string;
  /** Campo isca contra robôs. */
  site: string;
  cookies_aceitos: boolean;
  qualificacao?: {
    respostas: RespostasNatal;
    autoriza_saude: boolean;
    autoriza_contato: boolean;
  };
};

type Resultado =
  | { ok: true; eventId: string }
  | { ok: false; erros?: Record<string, string>; encerrada?: boolean };

export async function enviarInscricao(
  inscricao: Inscricao,
): Promise<Resultado> {
  const resposta = await fetch("/api/inscricao", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inscricao),
    signal: AbortSignal.timeout(25_000),
  });

  return resposta.json();
}
