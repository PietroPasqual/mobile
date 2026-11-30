import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CarrinhoProvider } from './src/context/CarrinhoContext';
import { PedidosProvider } from './src/context/PedidosContext';
import { SessaoProvider } from './src/context/SessaoContext';
import { SugestoesProvider } from './src/context/SugestoesContext';
import AppNavigator from './src/navigation/AppNavigator';
import { cores } from './src/theme/colors';
import { LARGURA_CELULAR } from './src/utils/larguraTela';

// Ponto de entrada do app: providers + navegação
export default function App() {
  const { width, height } = useWindowDimensions();

  // No PC (web com janela larga), mostra o app dentro de uma moldura de celular,
  // para continuar com a mesma aparência de quando é usado no celular.
  const mostrarMoldura = Platform.OS === 'web' && width > LARGURA_CELULAR + 80;

  const app = (
    <SafeAreaProvider>
      <SessaoProvider>
        <CarrinhoProvider>
          <PedidosProvider>
            <SugestoesProvider>
              <AppNavigator />
              <StatusBar style="dark" />
            </SugestoesProvider>
          </PedidosProvider>
        </CarrinhoProvider>
      </SessaoProvider>
    </SafeAreaProvider>
  );

  if (!mostrarMoldura) {
    return app;
  }

  return (
    <View style={styles.fundo}>
      <View style={[styles.moldura, { height: Math.min(height - 48, 844) }]}>
        <View style={styles.tela}>{app}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Fundo cinza claro atrás do celular simulado
  fundo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E9E2D8',
  },
  // Corpo do celular: largura fixa de celular, bordas arredondadas e sombra
  moldura: {
    // + 20 porque a borda de 10px de cada lado não pode diminuir a área da tela
    width: LARGURA_CELULAR + 20,
    borderRadius: 36,
    borderWidth: 10,
    borderColor: cores.primariaEscura,
    backgroundColor: cores.fundo,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
  // Área da tela dentro da moldura: ocupa todo o espaço disponível
  tela: {
    flex: 1,
  },
});
