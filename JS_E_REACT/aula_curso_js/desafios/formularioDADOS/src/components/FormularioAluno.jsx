import React from 'react';

export default function FormularioAluno({
  formData,
  setFormData,
  onSubmit,
  idEmEdicao,
  onCancelarEdicao
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h2 className="card-title mb-3">
          {idEmEdicao ? '✏️ Editar Aluno' : '➕ Cadastrar Novo Aluno'}
        </h2>

        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Nome Completo *</label>
              <input
                type="text"
                name="nome"
                className="form-control"
                placeholder="Ex: Ana Silva"
                value={formData.nome}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">E-mail *</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="ana@email.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Idade *</label>
              <input
                type="number"
                name="idade"
                className="form-control"
                placeholder="Ex: 21"
                value={formData.idade}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Faculdade *</label>
              <input
                type="text"
                name="faculdade"
                className="form-control"
                placeholder="Ex: USP, UNICAMP"
                value={formData.faculdade}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Matrícula *</label>
              <input
                type="text"
                name="matricula"
                className="form-control"
                placeholder="Ex: 2024001"
                value={formData.matricula}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-12">
              <label className="form-label">Curso *</label>
              <input
                type="text"
                name="curso"
                className="form-control"
                placeholder="Ex: Engenharia de Software"
                value={formData.curso}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mt-4 d-flex gap-2">
            <button type="submit" className="btn btn-primary px-4">
              {idEmEdicao ? 'Salvar Alterações' : 'Cadastrar Aluno'}
            </button>
            {idEmEdicao && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancelarEdicao}
              >
                Cancelar Edição
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
