"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { InatelLogo } from "./InatelLogo";
import { SideMenu } from "./SideMenu";
import { NotificacoesPanel } from "./NotificacoesPanel";
import { useCandidaturas } from "@/contexts/CandidaturasContext";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const router = useRouter();
  const { notificacoes } = useCandidaturas();

  const naoLidas = notificacoes.filter((n) => !n.lida).length;

  return (
    <>
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-card/80 px-6 py-3 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="rounded-full p-2 text-text transition-colors hover:bg-border/40"
          aria-label="Abrir menu"
        >
          <Icon name="menu" size={28} className="text-primary" />
        </button>

        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="flex items-center"
          aria-label="Ir para o dashboard"
        >
          <InatelLogo className="w-20" />
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setNotifOpen(true)}
            className="relative rounded-full p-2 text-text transition-colors hover:bg-border/40"
            aria-label="Notificações"
          >
            <Icon
              name="notifications"
              size={26}
              className="text-primary"
            />
            {naoLidas > 0 ? (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-status-rejeitado px-1 text-[10px] font-bold text-white">
                {naoLidas}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="rounded-full p-2 text-text transition-colors hover:bg-border/40"
            aria-label="Perfil"
          >
            <Icon name="person" size={28} className="text-primary" />
          </button>
        </div>
      </header>

      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <NotificacoesPanel
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
      />
    </>
  );
}
