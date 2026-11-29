import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icone from '../components/Icone';
import { useSessao } from '../context/SessaoContext';
import { usePedidos } from '../context/PedidosContext';
import { cores, ESPACO } from '../theme/colors';
import { formatarPreco } from '../utils/formatarPreco';

// Perfil da conta logada (dados fictícios de demonstração).
// Mostra informações diferentes para cliente e para administrador.
export default function PerfilScreen() {
  const { conta, sair } = useSessao();
  const { pedidos, endereco } = usePedidos();

  const ehCliente = conta.papel === 'cliente';
  const iniciais = conta.nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join('');

  const totalGasto = pedidos.reduce((soma, pedido) => soma + pedido.total, 0);
  const enderecoPreenchido = endereco.rua.trim() && endereco.numero.trim() && endereco.bairro.trim();

  return (
    <SafeAreaView style={styles.tela} edges={['top']}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        {/* Cabeçalho com avatar e nome */}
        <View style={styles.topo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarTexto}>{iniciais}</Text>
          </View>
          <Text style={styles.nome}>{conta.nome}</Text>
          <View style={styles.selo}>
            <Icone nome={ehCliente ? 'cart-outline' : 'construct-outline'} tamanho={14} cor={cores.primaria} />
            <Text style={styles.seloTexto}> {conta.tipoConta}</Text>
          </View>
        </View>

        {/* Dados da conta */}
        <Text style={styles.secao}>Dados da conta</Text>
        <View style={styles.cartao}>
          <Linha icone="person-outline" rotulo="Usuário" valor={conta.usuario} />
          <Linha icone="shield-checkmark-outline" rotulo="Tipo de conta" valor={conta.tipoConta} ultima />
        </View>

        {ehCliente ? (
          <>
            {/* Resumo de compras (vem do histórico de pedidos) */}
            <Text style={styles.secao}>Suas compras</Text>
            <View style={styles.estatisticas}>
              <View style={styles.estatistica}>
                <Text style={styles.estatisticaValor}>{pedidos.length}</Text>
                <Text style={styles.estatisticaRotulo}>pedidos</Text>
              </View>
              <View style={styles.estatistica}>
                <Text style={styles.estatisticaValor}>{formatarPreco(totalGasto)}</Text>
                <Text style={styles.estatisticaRotulo}>total gasto</Text>
              </View>
            </View>

            {/* Endereço salvo no carrinho */}
            <Text style={styles.secao}>Endereço de entrega</Text>
            <View style={styles.cartao}>
              {enderecoPreenchido ? (
                <View style={styles.enderecoLinha}>
                  <Icone nome="location-outline" tamanho={22} />
                  <View style={styles.enderecoTextos}>
                    <Text style={styles.enderecoTexto}>
                      {endereco.rua}, {endereco.numero}
                    </Text>
                    <Text style={styles.enderecoSuave}>
                      {endereco.bairro}
                      {endereco.complemento?.trim() ? ` · ${endereco.complemento}` : ''}
                    </Text>
                  </View>
                </View>
              ) : (
                <Text style={styles.enderecoSuave}>
                  Nenhum endereço salvo. Preencha no carrinho para aparecer aqui.
                </Text>
              )}
            </View>
          </>
        ) : (
          <>
            <Text style={styles.secao}>Acesso</Text>
            <View style={styles.cartao}>
              <Text style={styles.enderecoSuave}>
                Você pode editar, excluir e cadastrar sugestões na API pelas abas do administrador.
              </Text>
            </View>
          </>
        )}

        <Pressable onPress={sair} style={({ pressed }) => [styles.sair, pressed && styles.pressionado]}>
          <Icone nome="log-out-outline" tamanho={20} cor={cores.perigo} />
          <Text style={styles.sairTexto}> Sair da conta</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

// Linha de informação: ícone, rótulo e valor
function Linha({ icone, rotulo, valor, ultima = false }) {
  return (
    <View style={[styles.linha, !ultima && styles.linhaSeparada]}>
      <Icone nome={icone} tamanho={20} />
      <View style={styles.linhaTextos}>
        <Text style={styles.linhaRotulo}>{rotulo}</Text>
        <Text style={styles.linhaValor}>{valor}</Text>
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
    paddingBottom: ESPACO * 2,
  },
  topo: {
    alignItems: 'center',
    backgroundColor: cores.card,
    borderRadius: 22,
    paddingVertical: 24,
    paddingHorizontal: ESPACO,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: cores.primaria,
    borderWidth: 4,
    borderColor: cores.destaque,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTexto: {
    fontSize: 30,
    fontWeight: '800',
    color: cores.branco,
  },
  nome: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: '800',
    color: cores.texto,
  },
  selo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: cores.fundo,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  seloTexto: {
    fontSize: 13,
    fontWeight: '700',
    color: cores.primaria,
  },
  secao: {
    marginTop: 22,
    marginBottom: 10,
    fontSize: 17,
    fontWeight: '800',
    color: cores.texto,
  },
  cartao: {
    backgroundColor: cores.card,
    borderRadius: 18,
    padding: ESPACO,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  linhaSeparada: {
    borderBottomWidth: 1,
    borderBottomColor: cores.borda,
  },
  linhaTextos: {
    marginLeft: 12,
  },
  linhaRotulo: {
    fontSize: 12,
    color: cores.textoSuave,
  },
  linhaValor: {
    marginTop: 2,
    fontSize: 15,
    fontWeight: '600',
    color: cores.texto,
  },
  estatisticas: {
    flexDirection: 'row',
    gap: 12,
  },
  estatistica: {
    flex: 1,
    backgroundColor: cores.card,
    borderRadius: 18,
    padding: ESPACO,
    alignItems: 'center',
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  estatisticaValor: {
    fontSize: 18,
    fontWeight: '800',
    color: cores.primaria,
  },
  estatisticaRotulo: {
    marginTop: 2,
    fontSize: 12,
    color: cores.textoSuave,
  },
  enderecoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  enderecoTextos: {
    flex: 1,
    marginLeft: 12,
  },
  enderecoTexto: {
    fontSize: 15,
    fontWeight: '700',
    color: cores.texto,
  },
  enderecoSuave: {
    marginTop: 2,
    fontSize: 14,
    lineHeight: 20,
    color: cores.textoSuave,
  },
  sair: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: cores.perigo,
    backgroundColor: cores.card,
  },
  pressionado: {
    opacity: 0.8,
  },
  sairTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.perigo,
  },
});
