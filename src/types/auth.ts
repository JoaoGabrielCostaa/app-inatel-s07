export type Curso =
  | "Engenharia de Software"
  | "Engenharia de Computação"
  | "Engenharia de Telecomunicações"
  | "Engenharia Eletrônica"
  | "Engenharia de Controle e Automação";

export type Usuario = {
  matricula: string;
  senha: string;
  nome: string;
  email: string;
  curso: Curso;
  periodo: number;
};

export type UsuarioPublico = Omit<Usuario, "senha">;
