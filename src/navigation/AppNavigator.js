import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text } from 'react-native';
import Icone from '../components/Icone';
import { useCarrinho } from '../context/CarrinhoContext';
import { useSessao } from '../context/SessaoContext';
import CarrinhoScreen from '../screens/CarrinhoScreen';
import DetailScreen from '../screens/DetailScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import PerfilScreen from '../screens/PerfilScreen';
import PedidosScreen from '../screens/PedidosScreen';
import RegisterScreen from '../screens/RegisterScreen';
import SuggestionsScreen from '../screens/SuggestionsScreen';
import { cores } from '../theme/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Ícone da aba: versão preenchida quando ativa e contorno quando inativa
function IconeAba({ nome, focado }) {
  return <Icone nome={focado ? nome : `${nome}-outline`} tamanho={24} cor={focado ? cores.primaria : cores.textoSuave} />;
}

// Botão "Sair" no canto do cabeçalho das abas
function BotaoSair() {
  const { sair } = useSessao();
  return (
    <Pressable onPress={sair} style={styles.botaoSair}>
      <Text style={styles.botaoSairTexto}>Sair</Text>
    </Pressable>
  );
}

const cabecalho = {
  headerStyle: { backgroundColor: cores.fundo },
  headerTintColor: cores.primariaEscura,
  headerTitleStyle: { fontWeight: '800' },
  headerShadowVisible: false,
};

// Abas do CLIENTE: cardápio, carrinho (com contador) e saída
function AbasCliente() {
  const { quantidadeTotal } = useCarrinho();
  return (
    <Tab.Navigator screenOptions={estiloAbas}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Cardápio',
          tabBarIcon: ({ focused }) => <IconeAba nome="cafe" focado={focused} />,
        }}
      />
      <Tab.Screen
        name="Carrinho"
        component={CarrinhoScreen}
        options={{
          title: 'Carrinho',
          tabBarIcon: ({ focused }) => <IconeAba nome="cart" focado={focused} />,
          tabBarBadge: quantidadeTotal > 0 ? quantidadeTotal : undefined,
        }}
      />
      <Tab.Screen
        name="Pedidos"
        component={PedidosScreen}
        options={{
          title: 'Meus pedidos',
          tabBarIcon: ({ focused }) => <IconeAba nome="receipt" focado={focused} />,
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused }) => <IconeAba nome="person" focado={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

// Abas do ADMINISTRADOR: lista da API (editar/excluir) e cadastro
function AbasAdmin() {
  return (
    <Tab.Navigator screenOptions={estiloAbas}>
      <Tab.Screen
        name="Sugestoes"
        component={SuggestionsScreen}
        options={{
          title: 'Sugestões',
          tabBarIcon: ({ focused }) => <IconeAba nome="chatbubbles" focado={focused} />,
        }}
      />
      <Tab.Screen
        name="Cadastro"
        component={RegisterScreen}
        options={{
          title: 'Cadastrar',
          tabBarIcon: ({ focused }) => <IconeAba nome="add-circle" focado={focused} />,
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused }) => <IconeAba nome="person" focado={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

// Navegação: sem login => Onboarding/Login. Com login => abas do papel escolhido.
// Quando o usuário sai (papel volta a null), o app volta sozinho para o Login.
export default function AppNavigator() {
  const { papel } = useSessao();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={cabecalho}>
        {papel === null ? (
          <>
            <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Principal"
              component={papel === 'admin' ? AbasAdmin : AbasCliente}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Detalhe"
              component={DetailScreen}
              options={{ title: 'Detalhe', headerBackTitle: 'Voltar' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  icone: {
    fontSize: 20,
    lineHeight: 24, // mesma altura do espaço do ícone, para não cortar o texto da aba
  },
  iconeInativo: {
    opacity: 0.45,
  },
  barraAbas: {
    backgroundColor: cores.card,
    borderTopColor: cores.borda,
  },
  textoAba: {
    fontWeight: '600',
  },
  botaoSair: {
    marginRight: 16,
  },
  botaoSairTexto: {
    fontSize: 15,
    fontWeight: '700',
    color: cores.primaria,
  },
});

// Fica no fim do arquivo porque usa "styles" (que só existe depois de criado)
const estiloAbas = {
  ...cabecalho,
  tabBarActiveTintColor: cores.primaria,
  tabBarInactiveTintColor: cores.textoSuave,
  tabBarStyle: styles.barraAbas,
  tabBarLabelStyle: styles.textoAba,
  headerRight: () => <BotaoSair />,
};
