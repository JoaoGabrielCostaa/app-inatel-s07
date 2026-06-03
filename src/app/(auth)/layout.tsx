"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { InatelLogo } from "@/components/layout/InatelLogo";
import { useAuth } from "@/contexts/AuthContext";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && user) {
      router.replace("/dashboard");
    }
  }, [ready, user, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-card p-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        <div className="mb-6 flex flex-col items-center gap-2">
          <InatelLogo className="w-28" />
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            App Inatel
          </p>
        </div>
        {children}
      </div>
    </main>
  );
}
