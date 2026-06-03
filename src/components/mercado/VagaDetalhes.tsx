"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import type { Vaga } from "@/types/vaga";

type Props = {
  vaga: Vaga;
  jaCandidatado: boolean;
};

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon name={icon} size={20} className="mt-0.5 text-primary" />
      <div>
        <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
        <p className="text-sm font-semibold text-text">{value}</p>
      </div>
    </div>
  );
}

export function VagaDetalhes({ vaga, jaCandidatado }: Props) {
  return (
    <div className="grid gap-5">
      <Link
        href="/mercado-trabalho"
        className="flex w-fit items-center gap-1 text-sm font-semibold text-primary hover:underline"
      >
        <Icon name="arrow_back" size={18} />
        Voltar para vagas
      </Link>

      <Card className="grid gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
            {vaga.logoEmoji}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-text">{vaga.titulo}</h1>
            <p className="text-sm text-muted">{vaga.empresa}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Badge tone="info">{vaga.modalidade}</Badge>
              <Badge tone="neutral">{vaga.area}</Badge>
              <Badge tone="primary">A partir do {vaga.periodoMinimo}º período</Badge>
            </div>
          </div>
        </div>

        <p className="text-sm text-text">{vaga.descricao}</p>

        {jaCandidatado ? (
          <div className="rounded-xl bg-status-aprovado/10 p-3 text-sm text-status-aprovado">
            <Icon name="check_circle" size={16} className="mr-1 align-text-top" />
            Você já se candidatou para esta vaga.
          </div>
        ) : (
          <Link href={`/mercado-trabalho/${vaga.id}/candidatar`}>
            <Button size="lg" fullWidth>
              <Icon name="send" size={18} />
              Candidatar-se
            </Button>
          </Link>
        )}
      </Card>

      <Card className="grid gap-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-text">
          <Icon name="task_alt" size={20} className="text-primary" />
          Requisitos
        </h2>
        <ul className="grid gap-2 text-sm text-text">
          {vaga.requisitos.map((r) => (
            <li key={r} className="flex items-start gap-2">
              <Icon name="check" size={16} className="mt-0.5 text-primary" />
              {r}
            </li>
          ))}
        </ul>

        <div className="grid gap-2">
          <p className="text-xs uppercase tracking-wide text-muted">
            Tecnologias
          </p>
          <div className="flex flex-wrap gap-1.5">
            {vaga.tecnologias.map((t) => (
              <Badge key={t} tone="primary">
                {t}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid gap-2">
          <p className="text-xs uppercase tracking-wide text-muted">
            Competências
          </p>
          <div className="flex flex-wrap gap-1.5">
            {vaga.competencias.map((c) => (
              <Badge key={c} tone="neutral">
                {c}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid gap-2">
          <p className="text-xs uppercase tracking-wide text-muted">Cursos</p>
          <div className="flex flex-wrap gap-1.5">
            {vaga.cursos.map((c) => (
              <Badge key={c} tone="neutral">
                {c}
              </Badge>
            ))}
          </div>
        </div>
      </Card>

      <Card className="grid gap-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-text">
          <Icon name="card_giftcard" size={20} className="text-primary" />
          Benefícios e informações
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <InfoRow icon="payments" label="Bolsa-auxílio" value={vaga.bolsa} />
          <InfoRow icon="schedule" label="Horário" value={vaga.horario} />
          <InfoRow
            icon="location_on"
            label="Localização"
            value={vaga.localizacao}
          />
          <InfoRow icon="event" label="Data limite" value={vaga.prazo} />
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-muted">
            Outros benefícios
          </p>
          <ul className="grid gap-1 text-sm text-text">
            {vaga.beneficios.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <Icon name="star" size={16} className="mt-0.5 text-primary" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}
