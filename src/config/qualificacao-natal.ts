export const perguntasNatal = [
  {
    campo: "situacao",
    titulo: "Qual é a sua situação hoje?",
    opcoes: ["Uso dentadura", "Falta um ou mais dentes", "Uso prótese parcial", "Só quero informações"],
  },
  {
    campo: "tempo",
    titulo: "Há quanto tempo você convive com isso?",
    opcoes: ["Menos de um ano", "De um a cinco anos", "Mais de cinco anos", "Não se aplica"],
  },
  {
    campo: "incomodo",
    titulo: "O que mais incomoda hoje?",
    opcoes: ["Comer", "Falar", "Sorrir", "Dor", "A prótese que solta", "Nada em especial"],
  },
  {
    campo: "avaliacao",
    titulo: "Você já fez avaliação para implante?",
    opcoes: ["Nunca fiz", "Já fiz e não iniciei o tratamento", "Estou comparando opções"],
  },
  {
    campo: "prazo",
    titulo: "Quando você pretende resolver isso?",
    opcoes: ["Agora", "Em até três meses", "Ainda estou pesquisando"],
  },
  {
    campo: "visita",
    titulo: "Você mora em Cachoeiro ou na região e consegue vir à clínica?",
    opcoes: [
      "Moro na região e consigo ir",
      "Moro fora da região e consigo ir",
      "Preciso confirmar se consigo ir",
      "Não consigo ir nesses dias",
    ],
  },
] as const;

export type CampoNatal = (typeof perguntasNatal)[number]["campo"];
export type RespostasNatal = Partial<Record<CampoNatal, string>>;

export const consentimentoSaudeNatal =
  "Autorizo o Instituto Odontológico Dr. Pablo Santos a usar minhas respostas sobre saúde bucal para preparar o atendimento da minha visita.";

export function qualificacaoNatalAtiva() {
  return process.env.NATAL_QUALIFICACAO_ATIVA === "true";
}
