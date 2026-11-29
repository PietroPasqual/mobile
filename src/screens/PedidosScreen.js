import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import StatusMessage from '../components/StatusMessage';
import { usePedidos } from '../context/PedidosContext';
import { cores, ESPACO } from '../theme/colors';
import { formatarPreco } from '../utils/formatarPreco';

// Histórico de pedidos do cliente (mais recente primeiro)
export default function PedidosScreen() {
  const { pedidos } = usePedidos();

  return (
    <SafeAreaView style={styles.tela} edges={['top']}>
      <FlatList
        data={pedidos}
        keyExtractor={(pedido) => pedido.id}
        contentContainerStyle={styles.conteudo}
        ListEmptyComponent={
          <StatusMessage
            icone="receipt-outline"
            titulo="Nenhum pedido ainda"
            mensagem="Quando você finalizar uma compra, ela aparece aqui."
          />
        }
        renderItem={({ item: pedido }) => <CartaoPedido pedido={pedido} />}
      />
    </SafeAreaView>
  );
}

function CartaoPedido({ pedido }) {
  const data = new Date(pedido.criadoEm).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  const complemento = pedido.endereco.complemento?.trim();

  return (
    <View style={styles.cartao}>
      <View style={styles.cabecalho}>
        <View>
          <Text style={styles.data}>{data}</Text>
          <Text style={styles.numero}>Pedido #{pedido.id.slice(-5)}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeTexto}>{pedido.status}</Text>
        </View>
      </View>

      <View style={styles.separador} />

      {pedido.itens.map((item) => (
        <View key={item.id} style={styles.linhaItem}>
          <Text style={styles.itemNome}>
            {item.quantidade}x {item.nome}
          </Text>
          <Text style={styles.itemPreco}>{formatarPreco(item.precoUnitario * item.quantidade)}</Text>
        </View>
      ))}

      <View style={styles.separador} />

      <Text style={styles.enderecoRotulo}>Entrega em</Text>
      <Text style={styles.endereco}>
        {pedido.endereco.rua}, {pedido.endereco.numero} — {pedido.endereco.bairro}
        {complemento ? ` (${complemento})` : ''}
      </Text>

      <View style={styles.rodapeCartao}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValor}>{formatarPreco(pedido.total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    padding: ESPACO,
    flexGrow: 1,
  },
  cartao: {
    backgroundColor: cores.card,
    borderRadius: 18,
    padding: ESPACO,
    marginBottom: 14,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  data: {
    fontSize: 13,
    color: cores.textoSuave,
  },
  numero: {
    marginTop: 2,
    fontSize: 17,
    fontWeight: '800',
    color: cores.texto,
  },
  badge: {
    backgroundColor: cores.sucesso,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeTexto: {
    color: cores.branco,
    fontSize: 12,
    fontWeight: '700',
  },
  separador: {
    height: 1,
    backgroundColor: cores.borda,
    marginVertical: 12,
  },
  linhaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  itemNome: {
    flex: 1,
    fontSize: 14,
    color: cores.texto,
  },
  itemPreco: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.textoSuave,
  },
  enderecoRotulo: {
    fontSize: 12,
    fontWeight: '700',
    color: cores.destaque,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  endereco: {
    marginTop: 2,
    fontSize: 14,
    color: cores.texto,
  },
  rodapeCartao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  totalLabel: {
    fontSize: 14,
    color: cores.textoSuave,
  },
  totalValor: {
    fontSize: 18,
    fontWeight: '800',
    color: cores.primaria,
  },
});
