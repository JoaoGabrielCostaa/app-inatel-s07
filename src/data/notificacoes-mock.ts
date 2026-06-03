import type { Notificacao } from "@/types/notificacao";

export const NOTIFICACOES_INICIAIS: Notificacao[] = [
  {
    id: "notif-1",
    icone: "notifications_active",
    mensagem: "Você possui um armário reservado com entrega para hoje.",
    lida: false,
    criadaEm: new Date().toISOString(),
  },
  {
    id: "notif-2",
    icone: "mail",
    mensagem: "Você possui uma pendência no financeiro.",
    lida: false,
    criadaEm: new Date().toISOString(),
  },
];
