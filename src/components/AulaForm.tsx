import { useEffect, useState } from "react";
import "../styles/aula.css";

type Aluno = {
  id: number;
  nome: string;
  status: "Presente" | "Falta";
};

type RegistroChamada = {
  data: string;
  registros: { nome: string; status: string }[];
};

const STORAGE_KEY_ALUNOS = "diario-aulas-alunos";
const STORAGE_KEY_CHAMADAS = "diario-aulas-chamadas";

function carregarAlunos(): Aluno[] {
  const raw = localStorage.getItem(STORAGE_KEY_ALUNOS);
  if (!raw) return [];
  return JSON.parse(raw);
}

function salvarAlunosStorage(alunos: Aluno[]) {
  localStorage.setItem(STORAGE_KEY_ALUNOS, JSON.stringify(alunos));
}

function salvarChamadaStorage(chamada: RegistroChamada) {
  const raw = localStorage.getItem(STORAGE_KEY_CHAMADAS);
  const chamadas: RegistroChamada[] = raw ? JSON.parse(raw) : [];
  chamadas.push(chamada);
  localStorage.setItem(STORAGE_KEY_CHAMADAS, JSON.stringify(chamadas));
}

export default function AulaForm() {
  const [data, setData] = useState("");
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [novoAluno, setNovoAluno] = useState("");

  useEffect(() => {
    const salvos = carregarAlunos();
    setAlunos(salvos.map(a => ({ ...a, status: "Presente" })));
  }, []);

  function marcarStatus(index: number, status: "Presente" | "Falta") {
    const copia = [...alunos];
    copia[index].status = status;
    setAlunos(copia);
  }

  function adicionarAluno() {
    if (!novoAluno.trim()) return;

    const novo: Aluno = {
      id: alunos.length > 0 ? Math.max(...alunos.map(a => a.id)) + 1 : 1,
      nome: novoAluno,
      status: "Presente",
    };

    const atualizados = [...alunos, novo];
    setAlunos(atualizados);
    salvarAlunosStorage(atualizados);
    setNovoAluno("");
  }

  function salvarChamada() {
    if (!data) {
      alert("Selecione a data da aula!");
      return;
    }

    const registros = alunos.map(a => ({
      nome: a.nome,
      status: a.status,
    }));

    salvarChamadaStorage({ data, registros });
    alert("Chamada salva com sucesso!");
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Registro de Aula</h1>

        {/* DATA */}
        <div className="field">
          <label>Data da aula</label>
          <input
            type="date"
            value={data}
            onChange={e => setData(e.target.value)}
          />
        </div>

        {/* LISTA DE ALUNOS */}
        <div className="lista">
          {alunos.map((aluno, index) => (
            <div key={aluno.id} className="aluno">
              <span>{aluno.nome}</span>

              <div className="acoes">
                <button
                  className={`btn presente ${
                    aluno.status === "Presente" ? "ativo" : ""
                  }`}
                  onClick={() => marcarStatus(index, "Presente")}
                >
                  ✓
                </button>

                <button
                  className={`btn falta ${
                    aluno.status === "Falta" ? "ativo" : ""
                  }`}
                  onClick={() => marcarStatus(index, "Falta")}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SEÇÃO ADICIONAR ALUNO */}
        <div className="add-aluno">
          <input
            type="text"
            placeholder="Nome do novo aluno"
            value={novoAluno}
            onChange={e => setNovoAluno(e.target.value)}
          />
          <button onClick={adicionarAluno}>Adicionar</button>
        </div>

        {/* SALVAR */}
        <button className="salvar" onClick={salvarChamada}>
          Salvar Aula
        </button>
      </div>
    </div>
  );
}
