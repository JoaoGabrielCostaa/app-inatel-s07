import type { Curso } from "./auth";

export type AreaAtuacao =
  | "Software"
  | "Hardware"
  | "Telecomunicações"
  | "Dados"
  | "Gestão";

export type Modalidade = "Presencial" | "Remoto" | "Híbrido";

export type Vaga = {
  id: string;
  titulo: string;
  empresa: string;
  logoEmoji: string;
  cursos: Curso[];
  area: AreaAtuacao;
  modalidade: Modalidade;
  requisitos: string[];
  tecnologias: string[];
  competencias: string[];
  periodoMinimo: number;
  bolsa: string;
  horario: string;
  localizacao: string;
  prazo: string;
  descricao: string;
  beneficios: string[];
};
