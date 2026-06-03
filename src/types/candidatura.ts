export type StatusCandidatura =
  | "Em análise"
  | "Entrevista"
  | "Aprovado"
  | "Rejeitado";

export type CurriculoMeta = {
  nome: string;
  tamanhoKb: number;
};

export type Candidatura = {
  id: string;
  vagaId: string;
  matricula: string;
  curriculo: CurriculoMeta;
  enviadaEm: string;
  status: StatusCandidatura;
  ultimaAtualizacao: string;
};
