import React, { useState } from 'react';
import FormularioAluno from './components/FormularioAluno';
import TabelaAlunos from './components/TabelaAlunos';
import FiltroCurso from './components/FiltroCurso';

export default function App() {
  // Estado inicial do formulário
  const estadoFormInicial = {
    nome: '',
    email: '',
    idade: '',
    faculdade: '',
    matricula: '',
    curso: '',
  };

  const [formData, setFormData] = useState(estadoFormInicial);
  const [alunos, setAlunos] = useState([
    {
      id: 1,
      nome: 'Carlos Eduardo',
      email: 'carlos@exemplo.com',
      idade: '22',
      faculdade: 'Tech Academy',
      matricula: '2024101',
      curso: 'Desenvolvimento Web React',
    },
    {
      id: 2,
      nome: 'Mariana Costa',
      email: 'mariana@exemplo.com',
      idade: '24',
      faculdade: 'Universidade Tech',
      matricula: '2024102',
      curso: 'Ciência da Computação',
    },
  ]);
  const [idEmEdicao, setIdEmEdicao] = useState(null);
  const [filtroCurso, setFiltroCurso] = useState('');

  const resetarFormulario = () => {
    setFormData(estadoFormInicial);
    setIdEmEdicao(null);
  };

  // Submissão (Create / Update)
  const handleSubmit = (e) => {
    e.preventDefault();

    const { nome, email, idade, faculdade, matricula, curso } = formData;
    if (!nome || !email || !idade || !faculdade || !matricula || !curso) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    if (idEmEdicao !== null) {
      setAlunos((prev) =>
        prev.map((aluno) =>
          aluno.id === idEmEdicao ? { ...formData, id: idEmEdicao } : aluno
        )
      );
    } else {
      const novoAluno = {
        ...formData,
        id: Date.now(),
      };
      setAlunos((prev) => [...prev, novoAluno]);
    }

    resetarFormulario();
  };

  const handleIniciarEdicao = (aluno) => {
    setFormData({
      nome: aluno.nome,
      email: aluno.email,
      idade: aluno.idade,
      faculdade: aluno.faculdade,
      matricula: aluno.matricula,
      curso: aluno.curso,
    });
    setIdEmEdicao(aluno.id);
  };

  const handleExcluir = (id) => {
    if (window.confirm('Deseja realmente excluir este aluno?')) {
      setAlunos((prev) => prev.filter((aluno) => aluno.id !== id));
      if (idEmEdicao === id) {
        resetarFormulario();
      }
    }
  };

  const alunosFiltrados = alunos.filter((aluno) =>
    aluno.curso.toLowerCase().includes(filtroCurso.toLowerCase())
  );

  return (
    <div className="container py-4">
      <header className="text-center mb-4">
        <h1 className="fw-bold text-dark">🎓 Sistema de Gestão de Alunos</h1>
        <p className="text-muted">Aula 12 - Formulários, CRUD e Bibliotecas em React</p>
      </header>

      {/* Componente do Formulário */}
      <FormularioAluno
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        idEmEdicao={idEmEdicao}
        onCancelarEdicao={resetarFormulario}
      />

      {/* Seção da Listagem */}
      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="card-title mb-0">📋 Alunos Cadastrados ({alunosFiltrados.length})</h3>
          </div>

          {/* Componente de Filtro */}
          <FiltroCurso
            filtroCurso={filtroCurso}
            setFiltroCurso={setFiltroCurso}
          />

          {/* Componente de Tabela */}
          <TabelaAlunos
            alunos={alunosFiltrados}
            onIniciarEdicao={handleIniciarEdicao}
            onExcluir={handleExcluir}
          />
        </div>
      </div>
    </div>
  );
}
