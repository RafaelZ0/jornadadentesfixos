import { Text } from "@/components/ui/Text";
import { perguntasNatal } from "@/config/qualificacao-natal";

export function EtapaNatal({
  id,
  atual,
  total,
}: {
  id: string;
  atual: number;
  total: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Text id={id} tabIndex={-1} tipo="apoio" className="font-bold">
        Etapa {atual} de {total}
      </Text>
      <progress
        className="h-2 w-full accent-action"
        aria-label="Progresso do cadastro"
        value={atual}
        max={total}
      />
    </div>
  );
}

export function PerguntaNatal({
  pergunta,
  resposta,
  aoResponder,
}: {
  pergunta: (typeof perguntasNatal)[number];
  resposta?: string;
  aoResponder: (resposta: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 font-display text-title font-semibold leading-tight">
        {pergunta.titulo}
      </legend>
      <div className="grid gap-2">
        {pergunta.opcoes.map((opcao) => (
          <label
            key={opcao}
            className="flex min-h-14 cursor-pointer items-center gap-3 rounded-control border border-edge px-3 py-2 text-lg leading-tight has-checked:border-action has-checked:bg-paper-2"
          >
            <input
              type="radio"
              name={pergunta.campo}
              className="size-5 shrink-0 accent-action"
              value={opcao}
              checked={resposta === opcao}
              onChange={() => aoResponder(opcao)}
            />
            {opcao}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
