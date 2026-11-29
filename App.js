import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CarrinhoProvider } from './src/context/CarrinhoContext';
import { PedidosProvider } from './src/context/PedidosContext';
import { SessaoProvider } from './src/context/SessaoContext';
import { SugestoesProvider } from './src/context/SugestoesContext';
import AppNavigator from './src/navigation/AppNavigator';

// Ponto de entrada do app: providers + navegação
export default function App() {
  return (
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
}
