import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CarrinhoProvider } from './src/context/CarrinhoContext';
import { SessaoProvider } from './src/context/SessaoContext';
import { SugestoesProvider } from './src/context/SugestoesContext';
import AppNavigator from './src/navigation/AppNavigator';

// Ponto de entrada do app: providers + navegação
export default function App() {
  return (
    <SafeAreaProvider>
      <SessaoProvider>
        <CarrinhoProvider>
          <SugestoesProvider>
            <AppNavigator />
            <StatusBar style="dark" />
          </SugestoesProvider>
        </CarrinhoProvider>
      </SessaoProvider>
    </SafeAreaProvider>
  );
}
