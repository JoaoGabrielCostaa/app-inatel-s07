"use client";

import { useEffect, useState } from "react";

type ToastType = "success" | "error" | "info";

type ToastData = {
  id: number;
  message: string;
  type: ToastType;
};

let listeners: Array<(t: ToastData) => void> = [];
let nextId = 1;

export function showToast(message: string, type: ToastType = "success") {
  const toast: ToastData = { id: nextId++, message, type };
  listeners.forEach((l) => l(toast));
}

const colors: Record<ToastType, string> = {
  success: "bg-status-aprovado text-white",
  error: "bg-status-rejeitado text-white",
  info: "bg-status-entrevista text-white",
};

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    const handler = (toast: ToastData) => {
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 3500);
    };
    listeners.push(handler);
    return () => {
      listeners = listeners.filter((l) => l !== handler);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={[
            "pointer-events-auto animate-fade-in rounded-xl px-4 py-3 text-sm font-semibold shadow-lg",
            colors[t.type],
          ].join(" ")}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
