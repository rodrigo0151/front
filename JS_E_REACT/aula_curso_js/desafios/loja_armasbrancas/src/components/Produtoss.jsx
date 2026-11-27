import CardProdutos from "./cardprodutos.jsx";

function Produtos({ produtos }) {
    return (
        <div className="lista-produtos">
            {produtos.map((produto) => (
                <CardProdutos key={produto.id} produto={produto} />
            ))}
        </div>
    );
}

export default Produtos;