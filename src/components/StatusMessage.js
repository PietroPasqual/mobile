import { StyleSheet, Text, View } from 'react-native';
import { cores } from '../theme/colors';
import CustomButton from './CustomButton';
import Icone from './Icone';

// Mensagem centralizada para estados especiais da lista:
// erro de conexão, lista vazia, "nenhum item encontrado" etc.
// Props:
//  - icone (nome do Ionicons), titulo, mensagem: conteúdo exibido
//  - textoBotao + onPressBotao: botão opcional (ex.: "Tentar novamente")
export default function StatusMessage({ icone, titulo, mensagem, textoBotao, onPressBotao }) {
  return (
    <View style={styles.container}>
      <View style={styles.circulo}>
        <Icone nome={icone} tamanho={44} />
      </View>
      <Text style={styles.titulo}>{titulo}</Text>
      {mensagem ? <Text style={styles.mensagem}>{mensagem}</Text> : null}
      {textoBotao ? (
        <CustomButton titulo={textoBotao} onPress={onPressBotao} style={styles.botao} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // Tudo empilhado em COLUNA e centralizado
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  circulo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: cores.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: cores.texto,
    textAlign: 'center',
  },
  mensagem: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: cores.textoSuave,
    textAlign: 'center',
  },
  botao: {
    marginTop: 20,
    alignSelf: 'stretch',
  },
});
