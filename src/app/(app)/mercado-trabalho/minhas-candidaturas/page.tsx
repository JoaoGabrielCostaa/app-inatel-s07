"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { useCandidaturas } from "@/contexts/CandidaturasContext";
import { VAGAS_MOCK } from "@/data/vagas-mock";
import { CandidaturaCard } from "@/components/mercado/CandidaturaCard";

export default function MinhasCandidaturasPage() {
  const { user } = useAuth();
  const { candidaturasDoUsuario } = useCandidaturas();

  if (!user) return null;

  const minhas = candidaturasDoUsuario(user.matricula);
  const ordenadas = [...minhas].sort(
    (a, b) =>
      new Date(b.ultimaAtualizacao).getTime() -
      new Date(a.ultimaAtualizacao).getTime(),
  );

  const getVaga = (vagaId: string) => VAGAS_MOCK.find((v) => v.id === vagaId);

  return (
    <div className="grid gap-5">
      <header className="grid gap-2">
        <Link
          href="/mercado-trabalho"
          className="flex w-fit items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          <Icon name="arrow_back" size={18} />
          Mercado de Trabalho
        </Link>
        <h1 className="text-2xl font-bold text-text">Minhas candidaturas</h1>
        <p className="text-sm text-muted">
          Acompanhe o status das suas candidaturas em tempo real. Você também
          recebe notificações quando há atualizações.
        </p>
      </header>

      {ordenadas.length === 0 ? (
        <Card className="grid place-items-center gap-2 py-10 text-center">
          <Icon name="folder_open" size={36} className="text-muted" />
          <p className="text-sm font-semibold text-text">
            Você ainda não se candidatou a nenhuma vaga.
          </p>
          <p className="text-xs text-muted">
            Explore o Mercado de Trabalho e candidate-se a oportunidades que
            combinam com você.
          </p>
          <Link
            href="/mercado-trabalho"
            className="mt-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-dark"
          >
            Ver vagas disponíveis
          </Link>
        </Card>
      ) : (
        <div className="grid gap-3">
          {ordenadas.map((c) => (
            <CandidaturaCard
              key={c.id}
              candidatura={c}
              vaga={getVaga(c.vagaId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
