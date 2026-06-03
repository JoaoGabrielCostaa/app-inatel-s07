"use client";

import { Icon } from "@/components/ui/Icon";
import { useCandidaturas } from "@/contexts/CandidaturasContext";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function NotificacoesPanel({ open, onClose }: Props) {
  const { notificacoes, marcarNotificacaoLida, limparNotificacoes } =
    useCandidaturas();

  return (
    <>
      <div
        onClick={onClose}
        className={[
          "fixed inset-0 z-30 bg-black/30 transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        aria-hidden="true"
      />
      <aside
        className={[
          "fixed right-0 top-0 z-40 h-full w-96 max-w-[90vw] bg-card shadow-xl",
          "flex flex-col transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-lg font-bold text-text">Notificações</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-text hover:bg-border/40"
            aria-label="Fechar notificações"
          >
            <Icon name="close" size={22} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {notificacoes.length === 0 ? (
            <p className="text-sm text-muted">Nenhuma notificação por aqui.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {notificacoes.map((n) => (
                <li
                  key={n.id}
                  onClick={() => marcarNotificacaoLida(n.id)}
                  className={[
                    "flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-3 transition-colors",
                    n.lida ? "opacity-60" : "hover:border-primary/40",
                  ].join(" ")}
                >
                  <Icon
                    name={n.icone}
                    size={20}
                    className="mt-0.5 text-primary"
                  />
                  <div className="flex-1 text-sm text-text">
                    <p>{n.mensagem}</p>
                    <p className="mt-1 text-xs text-muted">
                      {new Date(n.criadaEm).toLocaleString("pt-BR")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {notificacoes.length > 0 ? (
          <div className="border-t border-border p-4">
            <button
              type="button"
              onClick={limparNotificacoes}
              className="w-full rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-text hover:bg-border/30"
            >
              Limpar todas
            </button>
          </div>
        ) : null}
      </aside>
    </>
  );
}
