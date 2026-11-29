import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icone from '../components/Icone';
import CustomButton from '../components/CustomButton';
import { useSessao } from '../context/SessaoContext';
import { encontrarConta } from '../data/contas';
import { cores, ESPACO } from '../theme/colors';

// Tela de entrada: o usuário escolhe se é cliente ou administrador.
// Cliente entra direto. Administrador precisa da senha.
export default function LoginScreen() {
  const { entrar } = useSessao();
  const [escolhido, setEscolhido] = useState(null); // 'cliente' | 'admin'
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erroSenha, setErroSenha] = useState('');

  function trocarPapel(papel) {
    setEscolhido(papel);
    setErroSenha('');
  }

  function confirmar() {
    const conta = encontrarConta(escolhido, usuario, senha);
    if (conta) {
      entrar(conta);
    } else {
      setErroSenha('Usuário ou senha incorretos.');
    }
  }

  // Precisa escolher o tipo de acesso e preencher usuário e senha
  const podeEntrar = escolhido !== null && usuario.trim().length > 0 && senha.length > 0;

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.topo}>
        <View style={styles.logo}>
          <Icone nome="cafe" tamanho={42} cor={cores.destaque} />
        </View>
        <Text style={styles.nomeApp}>Grão Café</Text>
        <Text style={styles.subtituloTopo}>Entre para continuar</Text>
      </View>

      {/* Formulário rola e sobe com o teclado, sem cobrir os campos */}
      <KeyboardAvoidingView
        style={styles.corpo}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
      <ScrollView
        contentContainerStyle={styles.corpoConteudo}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.rotulo}>Quem está usando?</Text>

        <OpcaoAcesso
          icone="cart-outline"
          titulo="Cliente"
          descricao="Ver o cardápio, montar o carrinho e acompanhar pedidos."
          ativo={escolhido === 'cliente'}
          onPress={() => trocarPapel('cliente')}
        />
        <OpcaoAcesso
          icone="construct-outline"
          titulo="Administrador"
          descricao="Gerenciar as sugestões cadastradas na API."
          ativo={escolhido === 'admin'}
          onPress={() => trocarPapel('admin')}
        />

        {escolhido !== null && (
          <View style={styles.blocoSenha}>
            <Text style={styles.rotulo}>Usuário</Text>
            <TextInput
              value={usuario}
              onChangeText={(texto) => {
                setUsuario(texto);
                setErroSenha('');
              }}
              placeholder="Digite seu usuário"
              placeholderTextColor={cores.textoSuave}
              autoCapitalize="none"
              style={[styles.campoLinha, styles.campoUsuario]}
            />

            <Text style={[styles.rotulo, styles.rotuloSenha]}>Senha</Text>
            <View style={[styles.campoLinha, erroSenha && styles.campoErro]}>
              <TextInput
                value={senha}
                onChangeText={(texto) => {
                  setSenha(texto);
                  setErroSenha('');
                }}
                placeholder="Digite sua senha"
                placeholderTextColor={cores.textoSuave}
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
                style={styles.campo}
                onSubmitEditing={confirmar}
              />
              <Pressable onPress={() => setMostrarSenha((v) => !v)} hitSlop={10}>
                <Text style={styles.mostrar}>{mostrarSenha ? 'Ocultar' : 'Mostrar'}</Text>
              </Pressable>
            </View>
            {erroSenha ? <Text style={styles.erro}>{erroSenha}</Text> : null}
          </View>
        )}
      </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.rodape}>
        <CustomButton
          titulo="Entrar"
          onPress={confirmar}
          desabilitado={!podeEntrar}
        />
      </View>
    </SafeAreaView>
  );
}

// Cartão grande de escolha de acesso
function OpcaoAcesso({ icone, titulo, descricao, ativo, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.opcao, ativo && styles.opcaoAtiva, pressed && styles.pressionado]}
    >
      <View style={[styles.opcaoIcone, ativo && styles.opcaoIconeAtivo]}>
        <Icone nome={icone} tamanho={26} cor={ativo ? cores.primaria : cores.textoSuave} />
      </View>
      <View style={styles.opcaoTextos}>
        <Text style={styles.opcaoTitulo}>{titulo}</Text>
        <Text style={styles.opcaoDescricao}>{descricao}</Text>
      </View>
      <View style={[styles.radio, ativo && styles.radioAtivo]}>
        {ativo ? <View style={styles.radioPonto} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.primariaEscura,
  },
  topo: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: ESPACO,
  },
  logo: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: cores.primaria,
    borderWidth: 4,
    borderColor: cores.destaque,
    justifyContent: 'center',
    alignItems: 'center',
  },

  nomeApp: {
    marginTop: 12,
    fontSize: 24,
    fontWeight: '800',
    color: cores.branco,
    letterSpacing: 0.5,
  },
  subtituloTopo: {
    marginTop: 4,
    fontSize: 14,
    color: cores.destaque,
  },
  corpo: {
    flex: 1,
    backgroundColor: cores.fundo,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  corpoConteudo: {
    padding: 24,
    paddingTop: 28,
    paddingBottom: 28,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.texto,
    marginBottom: 10,
  },
  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.card,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: cores.borda,
    padding: 14,
    marginBottom: 12,
    shadowColor: cores.primariaEscura,
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  opcaoAtiva: {
    borderColor: cores.primaria,
    backgroundColor: '#FBF5EE',
  },
  pressionado: {
    opacity: 0.85,
  },
  opcaoIcone: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: cores.fundo,
    justifyContent: 'center',
    alignItems: 'center',
  },
  opcaoIconeAtivo: {
    backgroundColor: cores.card,
  },

  opcaoTextos: {
    flex: 1,
    marginLeft: 12,
    marginRight: 10,
  },
  opcaoTitulo: {
    fontSize: 16,
    fontWeight: '800',
    color: cores.texto,
  },
  opcaoDescricao: {
    marginTop: 2,
    fontSize: 13,
    lineHeight: 18,
    color: cores.textoSuave,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: cores.borda,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioAtivo: {
    borderColor: cores.primaria,
  },
  radioPonto: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: cores.primaria,
  },
  blocoSenha: {
    marginTop: 8,
  },
  campoUsuario: {
    paddingVertical: 13,
    paddingHorizontal: 14,
    fontSize: 16,
    color: cores.texto,
  },
  rotuloSenha: {
    marginTop: 14,
  },
  campoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.card,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  campoErro: {
    borderColor: cores.perigo,
  },
  campo: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 16,
    color: cores.texto,
  },
  mostrar: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.primaria,
  },
  erro: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '600',
    color: cores.perigo,
  },
  rodape: {
    backgroundColor: cores.fundo,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
  },
});
