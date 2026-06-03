"use client";

import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import type {
  AreaAtuacao,
  Modalidade,
} from "@/types/vaga";
import type { Curso } from "@/types/auth";

export type Filtros = {
  curso: string;
  area: string;
  modalidade: string;
  empresa: string;
};

type Props = {
  filtros: Filtros;
  onChange: (filtros: Filtros) => void;
  cursos: Curso[];
  areas: AreaAtuacao[];
  modalidades: Modalidade[];
  empresas: string[];
};

export function VagaFilters({
  filtros,
  onChange,
  cursos,
  areas,
  modalidades,
  empresas,
}: Props) {
  const update = <K extends keyof Filtros>(key: K, value: string) =>
    onChange({ ...filtros, [key]: value });

  const limpar = () =>
    onChange({ curso: "", area: "", modalidade: "", empresa: "" });

  const algumFiltro = Object.values(filtros).some((v) => v !== "");

  return (
    <Card className="grid gap-3">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-bold text-text">
          <Icon name="filter_list" size={20} className="text-primary" />
          Filtros
        </h3>
        {algumFiltro ? (
          <button
            type="button"
            onClick={limpar}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Limpar filtros
          </button>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Select
          label="Curso"
          name="curso"
          placeholder="Todos os cursos"
          value={filtros.curso}
          onChange={(e) => update("curso", e.target.value)}
          options={cursos.map((c) => ({ value: c, label: c }))}
        />
        <Select
          label="Área"
          name="area"
          placeholder="Todas as áreas"
          value={filtros.area}
          onChange={(e) => update("area", e.target.value)}
          options={areas.map((a) => ({ value: a, label: a }))}
        />
        <Select
          label="Modalidade"
          name="modalidade"
          placeholder="Todas modalidades"
          value={filtros.modalidade}
          onChange={(e) => update("modalidade", e.target.value)}
          options={modalidades.map((m) => ({ value: m, label: m }))}
        />
        <Select
          label="Empresa"
          name="empresa"
          placeholder="Todas as empresas"
          value={filtros.empresa}
          onChange={(e) => update("empresa", e.target.value)}
          options={empresas.map((e) => ({ value: e, label: e }))}
        />
      </div>
    </Card>
  );
}
