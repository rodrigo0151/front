import React from 'react';

export default function FiltroCurso({ filtroCurso, setFiltroCurso }) {
  return (
    <div className="row mb-3 align-items-center">
      <div className="col-md-6 ms-auto">
        <div className="input-group">
          <span className="input-group-text bg-white">🔍</span>
          <input
            type="text"
            className="form-control"
            placeholder="Filtrar alunos por curso..."
            value={filtroCurso}
            onChange={(e) => setFiltroCurso(e.target.value)}
          />
          {filtroCurso && (
            <button
              className="btn btn-outline-secondary"
              onClick={() => setFiltroCurso('')}
            >
              Limpar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
