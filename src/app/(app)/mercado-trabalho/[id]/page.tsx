"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { VAGAS_MOCK } from "@/data/vagas-mock";
import { VagaDetalhes } from "@/components/mercado/VagaDetalhes";
import { useAuth } from "@/contexts/AuthContext";
import { useCandidaturas } from "@/contexts/CandidaturasContext";

type Params = Promise<{ id: string }>;

export default function VagaDetalhesPage({ params }: { params: Params }) {
  const { id } = use(params);
  const vaga = VAGAS_MOCK.find((v) => v.id === id);

  const { user } = useAuth();
  const { candidaturasDoUsuario } = useCandidaturas();

  if (!vaga) {
    notFound();
  }

  const jaCandidatado = user
    ? candidaturasDoUsuario(user.matricula).some((c) => c.vagaId === vaga.id)
    : false;

  return <VagaDetalhes vaga={vaga} jaCandidatado={jaCandidatado} />;
}
