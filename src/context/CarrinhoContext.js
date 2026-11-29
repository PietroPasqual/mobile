import { createContext, useContext, useMemo, useState } from 'react';

// Carrinho global: guarda os itens escolhidos pelo cliente.
// Cada item é { produto, quantidade }. O preço usado é o promocional, se existir.
const CarrinhoContext = createContext(null);

export function precoDoProduto(produto) {
  return produto.precoPromocional != null ? produto.precoPromocional : produto.preco;
}

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  const valor = useMemo(() => {
    // Soma o preço de cada item vezes a quantidade
    const total = itens.reduce((soma, item) => soma + precoDoProduto(item.produto) * item.quantidade, 0);
    const quantidadeTotal = itens.reduce((soma, item) => soma + item.quantidade, 0);

    function adicionar(produto, quantidade = 1) {
      setItens((atuais) => {
        const existe = atuais.find((item) => item.produto.id === produto.id);
        if (existe) {
          // Já está no carrinho: soma a quantidade
          return atuais.map((item) =>
            item.produto.id === produto.id
              ? { ...item, quantidade: item.quantidade + quantidade }
              : item
          );
        }
        return [...atuais, { produto, quantidade }];
      });
    }

    // delta: +1 ou -1. Se a quantidade chegar a zero, o item sai do carrinho.
    function alterarQuantidade(produtoId, delta) {
      setItens((atuais) =>
        atuais
          .map((item) =>
            item.produto.id === produtoId
              ? { ...item, quantidade: item.quantidade + delta }
              : item
          )
          .filter((item) => item.quantidade > 0)
      );
    }

    function remover(produtoId) {
      setItens((atuais) => atuais.filter((item) => item.produto.id !== produtoId));
    }

    function limpar() {
      setItens([]);
    }

    return { itens, total, quantidadeTotal, adicionar, alterarQuantidade, remover, limpar };
  }, [itens]);

  return <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>;
}

// Uso nas telas: const { itens, adicionar } = useCarrinho();
export function useCarrinho() {
  return useContext(CarrinhoContext);
}
