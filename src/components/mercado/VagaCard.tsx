import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import type { Vaga } from "@/types/vaga";

type Props = {
  vaga: Vaga;
};

export function VagaCard({ vaga }: Props) {
  return (
    <Link href={`/mercado-trabalho/${vaga.id}`} className="block">
      <Card className="grid h-full gap-3 transition-transform hover:-translate-y-0.5 hover:shadow-md">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-2xl">
            {vaga.logoEmoji}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="truncate text-base font-bold text-text">
              {vaga.titulo}
            </h3>
            <p className="truncate text-sm text-muted">{vaga.empresa}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <Badge tone="info">{vaga.modalidade}</Badge>
          <Badge tone="neutral">{vaga.area}</Badge>
        </div>

        <ul className="grid gap-1 text-xs text-text">
          {vaga.requisitos.slice(0, 2).map((req) => (
            <li key={req} className="flex items-start gap-1">
              <Icon name="check" size={14} className="mt-0.5 text-primary" />
              <span className="line-clamp-1">{req}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted">
          <span className="flex items-center gap-1">
            <Icon name="schedule" size={14} />
            Prazo: {vaga.prazo}
          </span>
          <span className="font-semibold text-primary">Ver detalhes →</span>
        </div>
      </Card>
    </Link>
  );
}
