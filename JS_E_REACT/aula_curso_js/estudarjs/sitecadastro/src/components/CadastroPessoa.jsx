function CadastroPessoa({
  nome,
  idade,
  local,
  erro,
  onNomeChange,
  onIdadeChange,
  onLocalChange,
  onSubmit,
}) {
  return (
    <section className="cadastro">
      <div className="cabecalho">
        <span className="selo">Cadastro</span>
        <h1>Cadastre uma pessoa</h1>
        <p>Adicione os dados e confira a lista cadastrada.</p>
      </div>

      <form onSubmit={onSubmit}>
        <label>
          Nome
          {/* replace remove cada algarismo digitado ou colado no campo de nome. */}
          <input
            type="text"
            value={nome}
            onChange={(event) =>
              onNomeChange(event.target.value.replace(/[0-9]/g, ''))
            }
            placeholder="Digite o nome"
          />
        </label>

        <label>
          Idade
          {/* min e max limitam a idade a 1–100; step={1} permite somente números inteiros. */}
          <input
            type="number"
            min="1"
            max="100"
            step="1"
            value={idade}
            onChange={(event) => onIdadeChange(event.target.value)}
            placeholder="Ex: 25"
          />
        </label>

        <label>
          Local
          <input
            type="text"
            value={local}
            onChange={(event) => onLocalChange(event.target.value)}
            placeholder="Cidade ou estado"
          />
        </label>

        {/* Condicional com &&: a mensagem só aparece quando existe um erro. */}
        {erro && <p className="erro">{erro}</p>}

        <button type="submit">Cadastrar pessoa</button>
      </form>
    </section>
  )
}

export default CadastroPessoa
