import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLarguraTela } from '../utils/larguraTela';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import Icone from '../components/Icone';
import ProductCard from '../components/ProductCard';
import StatusMessage from '../components/StatusMessage';
import { useCarrinho } from '../context/CarrinhoContext';
import { categoriasMacro, categoriasMicro, produtos } from '../data/cardapio';
import { cores, ESPACO } from '../theme/colors';
import { formatarPreco } from '../utils/formatarPreco';

// Tela 2 — Home (cardápio): grid de 2 colunas com filtros macro/micro
export default function HomeScreen({ navigation }) {
  const [macroSelecionada, setMacroSelecionada] = useState(categoriasMacro[0].id);
  const [microSelecionada, setMicroSelecionada] = useState(null);
  const { itens, total, quantidadeTotal, adicionar } = useCarrinho();
  const alturaAbas = useBottomTabBarHeight();

  const largura = useLarguraTela();
  // 2 colunas: tira o espaço das laterais e o espaço do meio, divide por 2
  const larguraCard = (largura - ESPACO * 3) / 2;

  // Micros que pertencem à macro escolhida
  const microsDaMacro = categoriasMicro.filter((micro) => micro.macroId === macroSelecionada);

  // Produtos exibidos no grid
  const produtosFiltrados = produtos.filter((produto) => {
    if (microSelecionada) return produto.microId === microSelecionada;
    return microsDaMacro.some((micro) => micro.id === produto.microId);
  });

  function selecionarMacro(id) {
    setMacroSelecionada(id);
    setMicroSelecionada(null);
  }

  const cabecalho = (
    <View>
      {/* Cartão da cafeteria */}
      <View style={styles.loja}>
        <View style={styles.lojaLogo}>
          <Icone nome="cafe" tamanho={28} cor={cores.branco} />
        </View>
        <View style={styles.lojaTextos}>
          <Text style={styles.lojaNome}>Grão Café</Text>
          <Text style={styles.lojaDescricao}>Cafés especiais, lanches e doces feitos na hora</Text>
        </View>
      </View>

      {/* Categorias principais em pílulas */}
      <FlatList
        data={categoriasMacro}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pilulas}
        renderItem={({ item }) => {
          const ativa = item.id === macroSelecionada;
          return (
            <Pressable
              onPress={() => selecionarMacro(item.id)}
              style={[styles.pilula, ativa && styles.pilulaAtiva]}
            >
              <View style={styles.pilulaIconeEspaco}>
                <Icone nome={item.icone} tamanho={16} cor={ativa ? cores.branco : cores.primaria} />
              </View>
              <Text style={[styles.pilulaTexto, ativa && styles.pilulaTextoAtivo]}>{item.nome}</Text>
            </Pressable>
          );
        }}
      />

      {/* Subcategorias com linha embaixo da ativa */}
      <FlatList
        data={[{ id: 'todos', nome: 'Todos' }, ...microsDaMacro]}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.subcategorias}
        renderItem={({ item }) => {
          const ehTodos = item.id === 'todos';
          const ativa = ehTodos ? microSelecionada === null : item.id === microSelecionada;
          return (
            <Pressable
              onPress={() => setMicroSelecionada(ehTodos ? null : item.id)}
              style={styles.subcategoria}
            >
              <Text style={[styles.subcategoriaTexto, ativa && styles.subcategoriaTextoAtiva]}>
                {item.nome}
              </Text>
              <View style={[styles.subcategoriaLinha, ativa && styles.subcategoriaLinhaAtiva]} />
            </Pressable>
          );
        }}
      />

      <Text style={styles.contador}>
        {produtosFiltrados.length} {produtosFiltrados.length === 1 ? 'item' : 'itens'}
      </Text>
    </View>
  );

  return (
    <View style={styles.tela}>
      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListHeaderComponent={cabecalho}
        columnWrapperStyle={styles.linhaGrid}
        contentContainerStyle={[
          styles.conteudo,
          // Espaço extra no fim da lista para a barra do carrinho não cobrir o último item
          { paddingBottom: itens.length > 0 ? 110 : ESPACO },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<StatusMessage icone="search-outline" titulo="Nenhum item nesta categoria" />}
        renderItem={({ item }) => (
          <ProductCard
            nome={item.nome}
            descricao={item.descricao}
            preco={item.preco}
            precoPromocional={item.precoPromocional}
            imagem={item.imagem}
            largura={larguraCard}
            onPress={() => navigation.navigate('Detalhe', { produto: item })}
            onAdicionar={() => adicionar(item, 1)}
          />
        )}
      />

      {/* Barra fixa do carrinho: aparece quando há itens */}
      {quantidadeTotal > 0 && (
        <Pressable
          onPress={() => navigation.navigate('Carrinho')}
          style={[styles.barraCarrinho, { bottom: alturaAbas + 8 }]}
        >
          <View style={styles.barraContador}>
            <Text style={styles.barraContadorTexto}>{quantidadeTotal}</Text>
          </View>
          <Text style={styles.barraTexto}>Ver carrinho</Text>
          <Text style={styles.barraTotal}>{formatarPreco(total)}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    paddingHorizontal: ESPACO,
  },
  linhaGrid: {
    justifyContent: 'space-between',
  },
  loja: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.card,
    borderRadius: 18,
    padding: 14,
    marginTop: ESPACO,
    marginBottom: 16,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  lojaLogo: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: cores.primaria,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lojaLogoEmoji: {
    fontSize: 26,
  },
  lojaTextos: {
    flex: 1,
    marginLeft: 12,
  },
  lojaNome: {
    fontSize: 18,
    fontWeight: '800',
    color: cores.texto,
  },
  lojaDescricao: {
    marginTop: 2,
    fontSize: 13,
    color: cores.textoSuave,
  },
  pilulas: {
    paddingRight: ESPACO,
    gap: 8,
  },
  pilula: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: cores.card,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  pilulaAtiva: {
    backgroundColor: cores.primaria,
    borderColor: cores.primaria,
  },
  pilulaIconeEspaco: {
    marginRight: 6,
  },
  pilulaTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.texto,
  },
  pilulaTextoAtivo: {
    color: cores.branco,
  },
  subcategorias: {
    marginTop: 16,
    paddingRight: ESPACO,
    gap: 18,
  },
  subcategoria: {
    alignItems: 'center',
  },
  subcategoriaTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.textoSuave,
  },
  subcategoriaTextoAtiva: {
    color: cores.texto,
    fontWeight: '800',
  },
  subcategoriaLinha: {
    marginTop: 6,
    height: 3,
    width: '100%',
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  subcategoriaLinhaAtiva: {
    backgroundColor: cores.primaria,
  },
  contador: {
    marginTop: 16,
    marginBottom: 12,
    fontSize: 13,
    color: cores.textoSuave,
  },
  barraCarrinho: {
    position: 'absolute',
    left: ESPACO,
    right: ESPACO,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.primaria,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 14,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  barraContador: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: cores.destaque,
    justifyContent: 'center',
    alignItems: 'center',
  },
  barraContadorTexto: {
    fontSize: 13,
    fontWeight: '800',
    color: cores.primariaEscura,
  },
  barraTexto: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    fontWeight: '800',
    color: cores.branco,
  },
  barraTotal: {
    fontSize: 16,
    fontWeight: '800',
    color: cores.branco,
  },
});
