import React from 'react';

export default function TabelaAlunos({ alunos, onIniciarEdicao, onExcluir }) {
  if (alunos.length === 0) {
    return (
      <div className="alert alert-info text-center py-4 my-3">
        ℹ️ Nenhum aluno encontrado na lista.
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Idade</th>
            <th>Faculdade</th>
            <th>Matrícula</th>
            <th>Curso</th>
            <th className="text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno) => (
            <tr key={aluno.id}>
              <td className="fw-semibold">{aluno.nome}</td>
              <td>{aluno.email}</td>
              <td>{aluno.idade} anos</td>
              <td>{aluno.faculdade}</td>
              <td><code>{aluno.matricula}</code></td>
              <td><span className="badge bg-info text-dark">{aluno.curso}</span></td>
              <td className="text-center">
                <button
                  className="btn btn-sm btn-outline-warning me-2"
                  onClick={() => onIniciarEdicao(aluno)}
                  title="Editar Aluno"
                >
                  ✏️ Editar
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onExcluir(aluno.id)}
                  title="Excluir Aluno"
                >
                  🗑️ Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
