import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import StatusMessage from '../components/StatusMessage';
import { precoDoProduto, useCarrinho } from '../context/CarrinhoContext';
import { usePedidos } from '../context/PedidosContext';
import { cores, ESPACO } from '../theme/colors';
import { formatarPreco } from '../utils/formatarPreco';

// Tela do carrinho (aba do cliente): itens, endereço de entrega e finalização do pedido
export default function CarrinhoScreen({ navigation }) {
  const { itens, total, alterarQuantidade, remover, limpar } = useCarrinho();
  const { endereco, salvarEndereco, registrarPedido } = usePedidos();
  const [erros, setErros] = useState({});

  function mudarCampo(campo, texto) {
    salvarEndereco((atual) => ({ ...atual, [campo]: texto }));
    // Some o erro do campo assim que o usuário começa a digitar nele
    setErros((atuais) => ({ ...atuais, [campo]: undefined }));
  }

  function validarEndereco() {
    const novosErros = {};
    if (!endereco.rua.trim()) novosErros.rua = 'Informe a rua.';
    if (!endereco.numero.trim()) novosErros.numero = 'Informe o número.';
    if (!endereco.bairro.trim()) novosErros.bairro = 'Informe o bairro.';
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  function finalizar() {
    if (!validarEndereco()) {
      Alert.alert('Endereço incompleto', 'Preencha rua, número e bairro para entregar o pedido.');
      return;
    }
    Alert.alert('Confirmar pedido?', `Total de ${formatarPreco(total)}, entregue em ${endereco.rua}, ${endereco.numero}.`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Confirmar',
        onPress: () => {
          registrarPedido({ itens, total, endereco });
          limpar();
          Alert.alert('Pedido feito! ☕', 'Você pode acompanhar o pedido na aba Pedidos.', [
            { text: 'Ver pedidos', onPress: () => navigation.navigate('Pedidos') },
            { text: 'OK' },
          ]);
        },
      },
    ]);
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
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.tituloSecao}>Seus itens</Text>
        {itens.map(({ produto, quantidade }) => (
          <View key={produto.id} style={styles.cartao}>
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

        <Text style={styles.tituloSecao}>Endereço de entrega</Text>
        <View style={styles.cartao}>
          <View style={styles.formulario}>
            <Campo
              rotulo="Rua"
              valor={endereco.rua}
              onChangeText={(t) => mudarCampo('rua', t)}
              erro={erros.rua}
              placeholder="Ex.: Rua das Flores"
            />
            <View style={styles.linhaCampos}>
              <View style={styles.metade}>
                <Campo
                  rotulo="Número"
                  valor={endereco.numero}
                  onChangeText={(t) => mudarCampo('numero', t)}
                  erro={erros.numero}
                  placeholder="123"
                  teclado="numeric"
                />
              </View>
              <View style={styles.metade}>
                <Campo
                  rotulo="Bairro"
                  valor={endereco.bairro}
                  onChangeText={(t) => mudarCampo('bairro', t)}
                  erro={erros.bairro}
                  placeholder="Centro"
                />
              </View>
            </View>
            <Campo
              rotulo="Complemento (opcional)"
              valor={endereco.complemento}
              onChangeText={(t) => mudarCampo('complemento', t)}
              placeholder="Apto, bloco, referência"
            />
          </View>
        </View>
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

// Campo de texto com rótulo e mensagem de erro opcional
function Campo({ rotulo, valor, onChangeText, erro, placeholder, teclado }) {
  return (
    <View style={styles.campoGrupo}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <TextInput
        value={valor}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={cores.textoSuave}
        keyboardType={teclado}
        style={[styles.campo, erro && styles.campoErro]}
      />
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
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
    paddingBottom: ESPACO * 2,
  },
  tituloSecao: {
    marginTop: 4,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: '800',
    color: cores.texto,
  },
  cartao: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: cores.card,
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  imagem: {
    width: 76,
    height: 76,
    borderRadius: 14,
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
  formulario: {
    flex: 1,
  },
  linhaCampos: {
    flexDirection: 'row',
    gap: 10,
  },
  metade: {
    flex: 1,
  },
  campoGrupo: {
    marginBottom: 12,
  },
  rotulo: {
    marginBottom: 4,
    fontSize: 13,
    fontWeight: '600',
    color: cores.texto,
  },
  campo: {
    backgroundColor: cores.fundo,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: cores.texto,
  },
  campoErro: {
    borderColor: cores.perigo,
  },
  erro: {
    marginTop: 4,
    fontSize: 12,
    color: cores.perigo,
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
