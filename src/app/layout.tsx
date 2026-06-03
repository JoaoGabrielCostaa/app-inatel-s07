import type { Metadata } from "next";
import { Arimo } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { CandidaturasProvider } from "@/contexts/CandidaturasContext";
import { ToastContainer } from "@/components/ui/Toast";

const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-arimo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "App Inatel",
  description:
    "App Inatel: dashboard acadêmico e Mercado de Trabalho para alunos do Inatel.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      data-theme="inatel"
      className={arimo.variable}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined"
        />
      </head>
      <body className="font-sans">
        <ThemeProvider>
          <AuthProvider>
            <CandidaturasProvider>
              {children}
              <ToastContainer />
            </CandidaturasProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
