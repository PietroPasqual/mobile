import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import { SENHA_ADMIN, useSessao } from '../context/SessaoContext';
import { cores, ESPACO } from '../theme/colors';

// Tela de entrada: o usuário escolhe se é cliente ou administrador.
// Cliente: entra direto. Administrador: precisa da senha.
export default function LoginScreen() {
  const { entrar } = useSessao();
  const [escolhido, setEscolhido] = useState(null); // 'cliente' | 'admin'
  const [senha, setSenha] = useState('');

  function confirmar() {
    if (escolhido === 'cliente') {
      entrar('cliente');
      return;
    }
    if (senha === SENHA_ADMIN) {
      entrar('admin');
    } else {
      Alert.alert('Senha incorreta', 'Verifique a senha de administrador.');
    }
  }

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Como você quer entrar?</Text>

        <Pressable
          onPress={() => setEscolhido('cliente')}
          style={[styles.opcao, escolhido === 'cliente' && styles.opcaoAtiva]}
        >
          <Text style={styles.opcaoEmoji}>🛒</Text>
          <View style={styles.opcaoTextos}>
            <Text style={styles.opcaoTitulo}>Sou cliente</Text>
            <Text style={styles.opcaoDescricao}>Ver o cardápio, escolher e comprar.</Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => setEscolhido('admin')}
          style={[styles.opcao, escolhido === 'admin' && styles.opcaoAtiva]}
        >
          <Text style={styles.opcaoEmoji}>🛠️</Text>
          <View style={styles.opcaoTextos}>
            <Text style={styles.opcaoTitulo}>Sou administrador</Text>
            <Text style={styles.opcaoDescricao}>Gerenciar as sugestões da API.</Text>
          </View>
        </Pressable>

        {escolhido === 'admin' && (
          <TextInput
            value={senha}
            onChangeText={setSenha}
            placeholder="Senha de administrador"
            secureTextEntry
            style={styles.campo}
            placeholderTextColor={cores.textoSuave}
          />
        )}
      </View>

      <View style={styles.rodape}>
        <CustomButton
          titulo="Entrar"
          onPress={confirmar}
          desabilitado={escolhido === null}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    flex: 1,
    padding: ESPACO,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: cores.texto,
    marginBottom: 20,
  },
  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.card,
    borderWidth: 2,
    borderColor: cores.borda,
    borderRadius: 16,
    padding: ESPACO,
    marginBottom: 12,
  },
  opcaoAtiva: {
    borderColor: cores.primaria,
  },
  opcaoEmoji: {
    fontSize: 30,
    marginRight: 14,
  },
  opcaoTextos: {
    flex: 1,
  },
  opcaoTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: cores.texto,
  },
  opcaoDescricao: {
    marginTop: 2,
    fontSize: 14,
    color: cores.textoSuave,
  },
  campo: {
    marginTop: 8,
    backgroundColor: cores.card,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: cores.texto,
  },
  rodape: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
});
