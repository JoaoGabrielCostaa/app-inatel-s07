"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { useAuth } from "@/contexts/AuthContext";

type MenuItem = {
  href: string;
  label: string;
  icon: string;
};

const ITEMS: MenuItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "home" },
  { href: "/mercado-trabalho", label: "Mercado de Trabalho", icon: "work" },
  {
    href: "/mercado-trabalho/minhas-candidaturas",
    label: "Minhas Candidaturas",
    icon: "fact_check",
  },
];

type Props = {
  open: boolean;
  onClose: () => void;
};

export function SideMenu({ open, onClose }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
    router.push("/login");
  };

  return (
    <>
      <div
        onClick={onClose}
        className={[
          "fixed inset-0 z-30 bg-black/40 transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        aria-hidden="true"
      />
      <aside
        className={[
          "fixed left-0 top-0 z-40 h-full w-80 max-w-[85vw] bg-card shadow-xl",
          "flex flex-col transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted">
              Olá,
            </p>
            <p className="text-base font-bold text-text">
              {user?.nome ?? "Visitante"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-text hover:bg-border/40"
            aria-label="Fechar menu"
          >
            <Icon name="close" size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-3 py-4">
          {ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={[
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                  active
                    ? "bg-primary text-on-primary"
                    : "text-text hover:bg-primary/10",
                ].join(" ")}
              >
                <Icon name={item.icon} size={22} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-2 border-t border-border">
          <p className="px-5 pt-4 text-xs uppercase tracking-wide text-muted">
            Aparência
          </p>
          <ThemeSwitcher onSelect={onClose} />
        </div>

        <div className="mt-auto border-t border-border p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-status-rejeitado px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Icon name="logout" size={20} />
            Sair
          </button>
        </div>
      </aside>
    </>
  );
}
