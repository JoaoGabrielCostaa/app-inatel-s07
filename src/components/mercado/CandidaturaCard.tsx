import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "./StatusBadge";
import type { Candidatura } from "@/types/candidatura";
import type { Vaga } from "@/types/vaga";

type Props = {
  candidatura: Candidatura;
  vaga: Vaga | undefined;
};

function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function CandidaturaCard({ candidatura, vaga }: Props) {
  return (
    <Card className="grid gap-3">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-2xl">
          {vaga?.logoEmoji ?? "💼"}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="truncate text-base font-bold text-text">
            {vaga?.titulo ?? "Vaga removida"}
          </h3>
          <p className="truncate text-sm text-muted">
            {vaga?.empresa ?? "—"}
          </p>
        </div>
        <StatusBadge status={candidatura.status} />
      </div>

      <div className="grid gap-1 text-xs text-muted">
        <p className="flex items-center gap-1">
          <Icon name="event" size={14} />
          Enviada em {formatarData(candidatura.enviadaEm)}
        </p>
        <p className="flex items-center gap-1">
          <Icon name="update" size={14} />
          Última atualização em{" "}
          {formatarData(candidatura.ultimaAtualizacao)}
        </p>
        <p className="flex items-center gap-1">
          <Icon name="picture_as_pdf" size={14} />
          {candidatura.curriculo.nome}
        </p>
      </div>

      {vaga ? (
        <Link
          href={`/mercado-trabalho/${vaga.id}`}
          className="text-xs font-semibold text-primary hover:underline"
        >
          Ver detalhes da vaga →
        </Link>
      ) : null}
    </Card>
  );
}
