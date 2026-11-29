import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { cores } from '../theme/colors';
import { formatarPreco } from '../utils/formatarPreco';

// Card de produto do grid de 2 colunas da Home.
// Toque no card abre o detalhe; o botão "+" adiciona 1 unidade direto ao carrinho.
// Props:
//  - nome, preco, precoPromocional, imagem, descricao: dados do produto
//  - largura: largura do card, calculada na Home
//  - onPress: abre o detalhe
//  - onAdicionar: adiciona 1 unidade ao carrinho
export default function ProductCard({
  nome,
  preco,
  precoPromocional,
  imagem,
  descricao,
  largura,
  onPress,
  onAdicionar,
}) {
  const emPromocao = precoPromocional != null;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, { width: largura }, pressed && styles.pressionado]}
    >
      <View>
        <Image source={{ uri: imagem }} style={[styles.imagem, { height: largura * 0.72 }]} />
        {emPromocao && (
          <View style={styles.badge}>
            <Text style={styles.badgeTexto}>Promoção</Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.nome} numberOfLines={1}>
          {nome}
        </Text>
        <Text style={styles.descricao} numberOfLines={2}>
          {descricao}
        </Text>

        <View style={styles.rodape}>
          <View>
            {emPromocao && <Text style={styles.precoAntigo}>{formatarPreco(preco)}</Text>}
            <Text style={[styles.preco, emPromocao && styles.precoPromocional]}>
              {formatarPreco(emPromocao ? precoPromocional : preco)}
            </Text>
          </View>

          <Pressable
            onPress={(evento) => {
              // Impede que o toque no "+" também abra o detalhe
              evento.stopPropagation?.();
              onAdicionar();
            }}
            hitSlop={8}
            style={({ pressed }) => [styles.botaoAdd, pressed && styles.pressionado]}
          >
            <Text style={styles.botaoAddTexto}>+</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: cores.card,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  pressionado: {
    opacity: 0.9,
  },
  imagem: {
    width: '100%',
    backgroundColor: cores.borda,
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: cores.promocao,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeTexto: {
    color: cores.branco,
    fontSize: 11,
    fontWeight: '800',
  },
  info: {
    padding: 12,
  },
  nome: {
    fontSize: 15,
    fontWeight: '800',
    color: cores.texto,
  },
  descricao: {
    marginTop: 3,
    fontSize: 12,
    lineHeight: 16,
    color: cores.textoSuave,
    minHeight: 32,
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 8,
  },
  preco: {
    fontSize: 16,
    fontWeight: '800',
    color: cores.primaria,
  },
  precoPromocional: {
    color: cores.promocao,
  },
  precoAntigo: {
    fontSize: 12,
    color: cores.textoSuave,
    textDecorationLine: 'line-through',
  },
  botaoAdd: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: cores.primaria,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoAddTexto: {
    color: cores.branco,
    fontSize: 22,
    lineHeight: 24,
    fontWeight: '700',
  },
});
