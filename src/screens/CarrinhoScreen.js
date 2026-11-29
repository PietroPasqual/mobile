import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import StatusMessage from '../components/StatusMessage';
import { precoDoProduto, useCarrinho } from '../context/CarrinhoContext';
import { cores, ESPACO } from '../theme/colors';
import { formatarPreco } from '../utils/formatarPreco';

// Tela do carrinho (aba do cliente): ajusta quantidades e finaliza o pedido
export default function CarrinhoScreen() {
  const { itens, total, alterarQuantidade, remover, limpar } = useCarrinho();

  function finalizar() {
    Alert.alert(
      'Confirmar pedido?',
      `Total de ${formatarPreco(total)}.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => {
            limpar();
            Alert.alert('Pedido feito! ☕', 'Seu pedido foi registrado. Obrigado pela compra!');
          },
        },
      ]
    );
  }

  if (itens.length === 0) {
    return (
      <SafeAreaView style={styles.tela} edges={['top']}>
        <StatusMessage
          emoji="🛒"
          titulo="Seu carrinho está vazio"
          mensagem="Escolha um item no cardápio e toque em Adicionar ao carrinho."
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.tela} edges={['top']}>
      <ScrollView contentContainerStyle={styles.lista}>
        {itens.map(({ produto, quantidade }) => (
          <View key={produto.id} style={styles.linha}>
            <Image source={{ uri: produto.imagem }} style={styles.imagem} />

            <View style={styles.info}>
              <Text style={styles.nome} numberOfLines={2}>{produto.nome}</Text>
              <Text style={styles.precoUnitario}>{formatarPreco(precoDoProduto(produto))} cada</Text>

              <View style={styles.controles}>
                <Pressable style={styles.botaoQtd} onPress={() => alterarQuantidade(produto.id, -1)}>
                  <Text style={styles.botaoQtdTexto}>−</Text>
                </Pressable>
                <Text style={styles.qtd}>{quantidade}</Text>
                <Pressable style={styles.botaoQtd} onPress={() => alterarQuantidade(produto.id, 1)}>
                  <Text style={styles.botaoQtdTexto}>+</Text>
                </Pressable>

                <Pressable onPress={() => remover(produto.id)} style={styles.remover}>
                  <Text style={styles.removerTexto}>Remover</Text>
                </Pressable>
              </View>
            </View>

            <Text style={styles.subtotal}>{formatarPreco(precoDoProduto(produto) * quantidade)}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.rodape}>
        <View>
          <Text style={styles.totalLabel}>Total do pedido</Text>
          <Text style={styles.totalValor}>{formatarPreco(total)}</Text>
        </View>
        <CustomButton titulo="Finalizar pedido" onPress={finalizar} style={styles.botaoFinalizar} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  lista: {
    padding: ESPACO,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: cores.card,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  imagem: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: cores.borda,
  },
  info: {
    flex: 1,
    marginHorizontal: 12,
  },
  nome: {
    fontSize: 15,
    fontWeight: '700',
    color: cores.texto,
  },
  precoUnitario: {
    marginTop: 2,
    fontSize: 13,
    color: cores.textoSuave,
  },
  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  botaoQtd: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: cores.primaria,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoQtdTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.primaria,
  },
  qtd: {
    minWidth: 32,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
    color: cores.texto,
  },
  remover: {
    marginLeft: 'auto',
  },
  removerTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: cores.perigo,
  },
  subtotal: {
    fontSize: 14,
    fontWeight: '800',
    color: cores.primaria,
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: ESPACO,
    paddingVertical: 12,
    backgroundColor: cores.card,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
  },
  totalLabel: {
    fontSize: 13,
    color: cores.textoSuave,
  },
  totalValor: {
    fontSize: 20,
    fontWeight: '800',
    color: cores.texto,
  },
  botaoFinalizar: {
    flex: 1,
    marginLeft: ESPACO,
  },
});
