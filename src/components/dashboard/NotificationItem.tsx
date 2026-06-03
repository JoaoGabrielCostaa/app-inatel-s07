import { Icon } from "@/components/ui/Icon";
import type { Notificacao } from "@/types/notificacao";

type Props = {
  notificacao: Notificacao;
};

export function NotificationItem({ notificacao }: Props) {
  return (
    <div className="flex items-start gap-3">
      <Icon
        name={notificacao.icone}
        size={20}
        className="mt-0.5 text-primary"
      />
      <p className="text-sm text-text">{notificacao.mensagem}</p>
    </div>
  );
}
