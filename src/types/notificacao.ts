export type Notificacao = {
  id: string;
  icone: "notifications_active" | "mail" | "work" | "school";
  mensagem: string;
  lida: boolean;
  criadaEm: string;
};
