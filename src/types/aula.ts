export type DiaSemana = "seg" | "ter" | "qua" | "qui" | "sex";

export type Aula = {
  id: number;
  disciplina: string;
  data: DiaSemana;
  horario: string;
  local: string;
  provaAlert: boolean;
  prova: string;
  frequencia: string;
  nota: string;
};
