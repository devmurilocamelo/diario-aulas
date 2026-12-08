export type PresencaStatus = "Presente" | "Falta";

export interface AlunoPresenca {
  nome: string;
  status: PresencaStatus;
}

export interface AulaFormData {
  data: string;
  alunos: AlunoPresenca[];
}
