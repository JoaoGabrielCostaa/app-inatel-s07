"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { VAGAS_MOCK } from "@/data/vagas-mock";
import { CandidaturaForm } from "@/components/mercado/CandidaturaForm";

type Params = Promise<{ id: string }>;

export default function CandidatarPage({ params }: { params: Params }) {
  const { id } = use(params);
  const vaga = VAGAS_MOCK.find((v) => v.id === id);

  if (!vaga) {
    notFound();
  }

  return <CandidaturaForm vaga={vaga} />;
}
