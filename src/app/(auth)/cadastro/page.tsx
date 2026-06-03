import { CadastroForm } from "@/components/auth/CadastroForm";

export default function CadastroPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Criar conta</h1>
        <p className="text-sm text-muted">
          Cadastre-se para acessar o Mercado de Trabalho do Inatel.
        </p>
      </div>
      <CadastroForm />
    </div>
  );
}
