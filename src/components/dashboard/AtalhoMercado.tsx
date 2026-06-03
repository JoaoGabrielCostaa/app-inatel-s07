"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export function AtalhoMercado() {
  return (
    <Link href="/mercado-trabalho" className="block">
      <Card className="flex items-center gap-4 transition-transform hover:-translate-y-0.5">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-on-primary">
          <Icon name="work" size={28} />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-text">
            Mercado de Trabalho
          </h3>
          <p className="text-xs text-muted">
            Vagas de estágio e emprego selecionadas para o seu perfil.
          </p>
        </div>
        <Icon name="chevron_right" size={24} className="text-muted" />
      </Card>
    </Link>
  );
}
