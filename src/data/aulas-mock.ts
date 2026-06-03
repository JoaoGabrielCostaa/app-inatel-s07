import type { Aula, DiaSemana } from "@/types/aula";

export const AULAS_MOCK: Aula[] = [
  {
    id: 1,
    disciplina: "S05 - Interface Homem-máquina",
    data: "ter",
    horario: "10:00",
    local: "P1-S17",
    provaAlert: false,
    prova: "12/05",
    frequencia: "10/25",
    nota: "10",
  },
  {
    id: 2,
    disciplina: "E01 - Circuitos Elétricos em Corrente Contínua",
    data: "ter",
    horario: "10:00",
    local: "P1-S17",
    provaAlert: true,
    prova: "12/05",
    frequencia: "10/25",
    nota: "5",
  },
  {
    id: 3,
    disciplina: "M02 - Álgebra e Geometria Analítica",
    data: "ter",
    horario: "10:00",
    local: "P1-S17",
    provaAlert: true,
    prova: "12/05",
    frequencia: "10/25",
    nota: "7",
  },
];

export const DIA_HOJE: DiaSemana = "ter";
