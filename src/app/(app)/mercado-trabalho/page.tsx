"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { VAGAS_MOCK } from "@/data/vagas-mock";
import { VagaCard } from "@/components/mercado/VagaCard";
import {
  VagaFilters,
  type Filtros,
} from "@/components/mercado/VagaFilters";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import type { AreaAtuacao, Modalidade } from "@/types/vaga";
import type { Curso } from "@/types/auth";
import { useAuth } from "@/contexts/AuthContext";
import { useCandidaturas } from "@/contexts/CandidaturasContext";

const FILTROS_INICIAIS: Filtros = {
  curso: "",
  area: "",
  modalidade: "",
  empresa: "",
};

export default function MercadoTrabalhoPage() {
  const { user } = useAuth();
  const { candidaturasDoUsuario } = useCandidaturas();
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIAIS);

  const vagas = VAGAS_MOCK;

  const cursos = useMemo<Curso[]>(() => {
    const set = new Set<Curso>();
    vagas.forEach((v) => v.cursos.forEach((c) => set.add(c)));
    return Array.from(set).sort();
  }, [vagas]);

  const areas = useMemo<AreaAtuacao[]>(
    () => Array.from(new Set(vagas.map((v) => v.area))).sort() as AreaAtuacao[],
    [vagas],
  );

  const modalidades = useMemo<Modalidade[]>(
    () =>
      Array.from(new Set(vagas.map((v) => v.modalidade))).sort() as Modalidade[],
    [vagas],
  );

  const empresas = useMemo<string[]>(
    () => Array.from(new Set(vagas.map((v) => v.empresa))).sort(),
    [vagas],
  );

  const filtradas = useMemo(() => {
    return vagas.filter((v) => {
      if (filtros.curso && !v.cursos.includes(filtros.curso as Curso))
        return false;
      if (filtros.area && v.area !== filtros.area) return false;
      if (filtros.modalidade && v.modalidade !== filtros.modalidade)
        return false;
      if (filtros.empresa && v.empresa !== filtros.empresa) return false;
      return true;
    });
  }, [vagas, filtros]);

  const minhasCandidaturas = user
    ? candidaturasDoUsuario(user.matricula).length
    : 0;

  return (
    <div className="grid gap-5">
      <header className="grid gap-2">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text">Mercado de Trabalho</h1>
          <Link
            href="/mercado-trabalho/minhas-candidaturas"
            className="flex items-center gap-1 rounded-full border border-primary px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10"
          >
            <Icon name="fact_check" size={16} />
            Minhas candidaturas ({minhasCandidaturas})
          </Link>
        </div>
        <p className="text-sm text-muted">
          Vagas de estágio e emprego selecionadas para o seu perfil acadêmico.
        </p>
      </header>

      <VagaFilters
        filtros={filtros}
        onChange={setFiltros}
        cursos={cursos}
        areas={areas}
        modalidades={modalidades}
        empresas={empresas}
      />

      <p className="px-1 text-xs text-muted">
        {filtradas.length} {filtradas.length === 1 ? "vaga" : "vagas"} encontrada
        {filtradas.length === 1 ? "" : "s"}.
      </p>

      {filtradas.length === 0 ? (
        <Card className="grid place-items-center gap-2 py-10 text-center">
          <Icon name="search_off" size={36} className="text-muted" />
          <p className="text-sm font-semibold text-text">
            Nenhuma vaga encontrada com esses filtros.
          </p>
          <p className="text-xs text-muted">
            Tente limpar os filtros ou ajustar os critérios.
          </p>
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtradas.map((vaga) => (
            <VagaCard key={vaga.id} vaga={vaga} />
          ))}
        </div>
      )}
    </div>
  );
}
