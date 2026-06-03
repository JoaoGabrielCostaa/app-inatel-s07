import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Aula } from "@/types/aula";

type Props = {
  aula: Aula;
};

function corDaNota(nota: string) {
  const n = Number(nota);
  if (Number.isNaN(n)) return { bg: "bg-border", fg: "text-text" };
  if (n < 6) return { bg: "bg-status-rejeitado", fg: "text-white" };
  if (n < 8) return { bg: "bg-status-analise", fg: "text-black" };
  return { bg: "bg-status-aprovado", fg: "text-white" };
}

export function AulaCard({ aula }: Props) {
  const { bg, fg } = corDaNota(aula.nota);

  return (
    <Card className="grid gap-3">
      {aula.provaAlert ? (
        <Badge tone="primary" className="w-fit">
          PROVA: <b>{aula.prova}</b>
        </Badge>
      ) : null}

      <h3 className="truncate text-base font-bold text-text">
        {aula.disciplina}
      </h3>

      <p className="text-xs text-muted">
        Local e Horário:{" "}
        <span className="font-bold text-text">
          {aula.local} - {aula.horario}
        </span>
      </p>

      <div className="flex flex-wrap gap-2">
        <Badge tone="primary">
          FALTAS: <b>{aula.frequencia}</b>
        </Badge>
        <span
          className={[
            "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold",
            bg,
            fg,
          ].join(" ")}
        >
          CR: <b>{aula.nota}</b>
        </span>
      </div>
    </Card>
  );
}
