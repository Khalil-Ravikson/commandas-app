// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// Context Providers
import { MesaProvider } from './src/contexts/mesaContext';
import { ComandaProvider } from './src/contexts/ComandaContext';
import { ProductProvider } from './src/contexts/ProductContext';

// Types
import { Mesa, Comanda } from './src/types';

// Screens
import MesasScreen from './src/screens/MesasScreen';
import AddEditMesaScreen from './src/screens/AddEditMesaScreen';
import ComandaScreen from './src/screens/ComandaScreen';
import ProductSelectionScreen from './src/screens/ProductSelectionScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';

// Global Theme
import { theme } from './src/styles/theme';

// Define todas as rotas e os parâmetros que elas esperam
export type RootStackParamList = {
  ListaMesas: undefined;
  AddEditMesa: { mesa?: Mesa };
  Comanda: { mesaId: number; orderId?: number };
  ProductSelection: { orderId: number };
  Checkout: { comanda: Comanda };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    // Envolvemos o app com todos os Providers para que os dados sejam globais
    <ProductProvider>
      <MesaProvider>
        <ComandaProvider>
          <NavigationContainer>
            <StatusBar style="auto" />
            <Stack.Navigator
              initialRouteName="ListaMesas"
              screenOptions={{
                headerStyle: { backgroundColor: theme.colors.surface },
                headerTintColor: theme.colors.textPrimary,
                headerTitleStyle: { fontWeight: 'bold' },
                contentStyle: { backgroundColor: theme.colors.background },
              }}
            >
              <Stack.Screen name="ListaMesas" component={MesasScreen} options={{ title: 'Gerenciador de Mesas' }} />
              <Stack.Screen name="AddEditMesa" component={AddEditMesaScreen} options={({ route }) => ({ title: route.params?.mesa ? 'Editar Mesa' : 'Adicionar Mesa' })} />
              <Stack.Screen name="Comanda" component={ComandaScreen} options={{ title: 'Comanda' }} />
              <Stack.Screen name="ProductSelection" component={ProductSelectionScreen} options={{ title: 'Selecionar Produto' }} />
              <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Finalizar Pagamento' }} />
            </Stack.Navigator>
          </NavigationContainer>
        </ComandaProvider>
      </MesaProvider>
    </ProductProvider>
  );
}