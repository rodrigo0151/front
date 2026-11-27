
import { useState } from 'react';
import './App.css';
import Footer from './components/footer.jsx';
import produtos from './data/produtos.json';
import Produtos from './components/Produtoss.jsx';
import Header from './components/header.jsx';

const CATEGORIA_INICIAL = 'Todas';

function App() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(CATEGORIA_INICIAL);
  const categorias = [...new Set(produtos.map((produto) => produto.categoria))];
  const produtosFiltrados = categoriaSelecionada === 'Todas'                                           
    ? produtos
    : produtos.filter((produto) => produto.categoria === categoriaSelecionada);                         //se a categoria selecionada for 'Todas', exibe todos os produtos, caso contrário, filtra os produtos pela categoria selecionada

  return (
    <div className="App">
      <Header
        categorias={categorias}
        categoriaSelecionada={categoriaSelecionada}
        onSelecionarCategoria={setCategoriaSelecionada}
      />
      <main className="conteudo-principal">
        <section className="catalogo" aria-labelledby="titulo-catalogo">
          <h1 id="titulo-catalogo">Nossos produtos</h1>
          <p>
            Exibindo {produtosFiltrados.length} de {produtos.length} produtos
          </p>
          <Produtos produtos={produtosFiltrados} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
