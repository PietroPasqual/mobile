import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { cores } from '../theme/colors';
import Icone from './Icone';

// Caixa de aviso do próprio app (no lugar do Alert nativo).
// Funciona igual no celular e na web, e segue a identidade visual do app.
// Props:
//  - visivel: mostra ou esconde
//  - icone (nome do Ionicons), titulo, mensagem: conteúdo
//  - botoes: lista de { texto, onPress, secundario? }
//  - onFechar: chamado ao tocar fora da caixa (Android: botão voltar)
export default function ModalAviso({ visivel, icone, titulo, mensagem, botoes = [], onFechar }) {
  return (
    <Modal visible={visivel} transparent animationType="fade" onRequestClose={onFechar}>
      <View style={styles.fundo}>
        <View style={styles.caixa}>
          {icone ? (
            <View style={styles.circulo}>
              <Icone nome={icone} tamanho={36} />
            </View>
          ) : null}
          <Text style={styles.titulo}>{titulo}</Text>
          {mensagem ? <Text style={styles.mensagem}>{mensagem}</Text> : null}

          <View style={styles.botoes}>
            {botoes.map((botao) => (
              <Pressable
                key={botao.texto}
                onPress={botao.onPress}
                style={({ pressed }) => [
                  styles.botao,
                  botao.secundario ? styles.botaoSecundario : styles.botaoPrimario,
                  pressed && styles.pressionado,
                ]}
              >
                <Text style={[styles.botaoTexto, botao.secundario && styles.botaoTextoSecundario]}>
                  {botao.texto}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: 'rgba(43, 29, 22, 0.55)',
    justifyContent: 'center',
    padding: 24,
  },
  caixa: {
    backgroundColor: cores.card,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  circulo: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: cores.fundo,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  titulo: {
    fontSize: 20,
    fontWeight: '800',
    color: cores.texto,
    textAlign: 'center',
  },
  mensagem: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: cores.textoSuave,
    textAlign: 'center',
  },
  botoes: {
    alignSelf: 'stretch',
    marginTop: 22,
    gap: 10,
  },
  botao: {
    minHeight: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  botaoPrimario: {
    backgroundColor: cores.primaria,
  },
  botaoSecundario: {
    backgroundColor: cores.fundo,
    borderWidth: 1.5,
    borderColor: cores.borda,
  },
  pressionado: {
    opacity: 0.8,
  },
  botaoTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.branco,
  },
  botaoTextoSecundario: {
    color: cores.primariaEscura,
  },
});
