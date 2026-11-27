function ListaPessoas({ pessoas }) {
  return (
    <section className="lista">
      <div className="titulo-lista">
        <h2>Pessoas cadastradas</h2>
        {/* Condicional com &&: o contador aparece somente quando existe pessoa cadastrada. */}
        {pessoas.length > 0 && (
          <span className="contador">
            {/* Mostra "pessoa" no singular ou "pessoas" no plural. */}
            {pessoas.length} {pessoas.length === 1 
            ? 'pessoa' 
            : 'pessoas'
            }
          </span>
        )}
      </div>

      {/* Condicional ternária: escolhe a mensagem vazia ou a lista de pessoas. */}
      {pessoas.length === 0 ? (
        <div className="vazio">
          <span aria-hidden="true">+</span>
          <p>Nenhuma pessoa cadastrada ainda.</p>
        </div>
      ) : (
        <ul>
          {pessoas.map((pessoa) => (
            <li key={pessoa.id}>
              <div className="avatar" aria-hidden="true">
                {pessoa.nome.charAt(0).toUpperCase()}
              </div>
              <div className="dados">
                <strong>{pessoa.nome}</strong>
                <p>{pessoa.idade} anos · {pessoa.local}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ListaPessoas
