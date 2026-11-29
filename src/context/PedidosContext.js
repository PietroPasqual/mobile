import { createContext, useContext, useMemo, useState } from 'react';

// Guarda os pedidos feitos pelo cliente e o endereço de entrega.
// Fica só na memória: quando o app fecha, o histórico some (não há banco de dados nesta atividade).
const PedidosContext = createContext(null);

export function PedidosProvider({ children }) {
  const [pedidos, setPedidos] = useState([]);
  const [endereco, setEndereco] = useState({
    rua: '',
    numero: '',
    bairro: '',
    complemento: '',
  });

  const valor = useMemo(() => {
    // Cria um pedido novo no topo da lista (o mais recente primeiro)
    function registrarPedido({ itens, total, endereco: enderecoDoPedido }) {
      const agora = new Date();
      const pedido = {
        id: String(Date.now()),
        criadoEm: agora.toISOString(),
        // Copia os itens para o pedido não mudar se o carrinho mudar depois
        itens: itens.map((item) => ({
          id: item.produto.id,
          nome: item.produto.nome,
          quantidade: item.quantidade,
          precoUnitario: item.produto.precoPromocional != null
            ? item.produto.precoPromocional
            : item.produto.preco,
        })),
        total,
        endereco: { ...enderecoDoPedido },
        status: 'Recebido',
      };
      setPedidos((atuais) => [pedido, ...atuais]);
      return pedido;
    }

    return { pedidos, registrarPedido, endereco, salvarEndereco: setEndereco };
  }, [pedidos, endereco]);

  return <PedidosContext.Provider value={valor}>{children}</PedidosContext.Provider>;
}

export function usePedidos() {
  return useContext(PedidosContext);
}
