function formatarPreco(preco) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(preco);
}

function CardProdutos({ produto }) {
    return (
        <div className="card-produto">
            <img
                src={produto.imagem}
                alt={produto.nome}
            />

            <h2>{produto.nome}</h2>
<p className="categoria-produto">{produto.categoria}</p>
            <p>{produto.descricao}</p>
            <span className="preco-produto" style={{ color: 'green' }} > {formatarPreco(produto.preco)} </span>
        </div>
    );
}

export default CardProdutos;
