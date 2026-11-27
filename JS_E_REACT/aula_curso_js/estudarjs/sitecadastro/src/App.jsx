import { useState } from 'react'
import CadastroPessoa from './components/CadastroPessoa'
import ListaPessoas from './components/ListaPessoas'
import './styles/App.css'

function App() {
  // useState cria uma variável que pode ser atualizada na tela.
  // O primeiro item é o valor atual e o segundo é a função que altera esse valor.
  const [nome, setNome] = useState('')
  const [idade, setIdade] = useState('')
  const [local, setLocal] = useState('')

  // pessoas guarda todas as pessoas cadastradas em uma lista vazia.
  // erro guarda a mensagem exibida quando algum campo não foi preenchido.
  const [pessoas, setPessoas] = useState([])
  const [erro, setErro] = useState('')

  function cadastrarPessoa(event) {
    // Impede que o formulário recarregue a página ao ser enviado.
    event.preventDefault()

    // Condicional: verifica se algum campo está vazio.
    // O operador || significa "ou".
    if (!nome.trim() || !idade || !local.trim()) {
      setErro('Preencha todos os campos.')
      return
    }

    // \d representa qualquer algarismo de 0 a 9; test() verifica se há algum no nome.
    // Esta validação no envio impede salvar um nome com números.
    if (/\d/.test(nome)) {
      setErro('O nome não pode conter números.')
      return
    }

    // Number.isInteger rejeita idades decimais; as comparações aceitam somente de 1 a 100.
    const idadeNumerica = Number(idade)
    if (!Number.isInteger(idadeNumerica) || idadeNumerica < 1 || idadeNumerica > 100) {
      setErro('A idade deve ser um número inteiro entre 1 e 100.')
      return
    }

    // Mantemos as pessoas já cadastradas e adicionamos uma pessoa nova ao final.
    // O spread (...pessoas) copia todos os itens da lista existente.
    setPessoas([
      ...pessoas,
      {
        id: crypto.randomUUID(),
        nome: nome.trim(),
        idade: idadeNumerica,
        local: local.trim(),
      },
    ])

    // Depois do cadastro, limpamos os campos e removemos a mensagem de erro.
    setNome('')
    setIdade('')
    setLocal('')
    setErro('')
  }

  return (
    <main className="page">
      <CadastroPessoa
        nome={nome}
        idade={idade}
        local={local}
        erro={erro}
        onNomeChange={setNome}
        onIdadeChange={setIdade}
        onLocalChange={setLocal}
        onSubmit={cadastrarPessoa}
      />
      <ListaPessoas pessoas={pessoas} />
    </main>
  )
}

export default App
