// src/screens/CheckoutScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import { ScreenContainer, AppButton, Card } from '../components';
import { theme } from '../styles/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useComandas } from '../contexts/ComandaContext'; // Importar o context

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

export default function CheckoutScreen({ route, navigation }: Props) {
  const { comanda } = route.params;
  const { finalizeOrder } = useComandas(); // Pegar a função do context
  const [isPaying, setIsPaying] = useState(false);

  // Calcula os totais
  const subtotal = comanda.items.reduce((acc, item) => acc + (Number(item.price) * item.quantity), 0);
  const serviceFee = subtotal * 0.10;
  const total = subtotal + serviceFee;

  const handlePayment = async () => {
    setIsPaying(true);
    // Por enquanto, vamos usar 'dinheiro' como método padrão.
    // No futuro, você pode adicionar um seletor para o método.
    const success = await finalizeOrder(comanda.id, 'dinheiro');
    setIsPaying(false);

    if (success) {
      Alert.alert("Sucesso", "Comanda finalizada e paga com sucesso!", [
        { text: "OK", onPress: () => navigation.navigate('ListaMesas') } // Volta para a tela principal
      ]);
    } else {
      // O interceptor de erro em api.ts já deve ter mostrado um alerta mais específico.
    }
  };
  return (
    <ScreenContainer style={styles.container}>
      <Card>
        <Text style={styles.title}>Resumo da Comanda #{comanda.id}</Text>
        <Text style={styles.table}>Mesa: {comanda.table_number}</Text>
        <FlatList
          data={comanda.items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.itemRow}>
              <Text>{item.quantity}x {item.product_name}</Text>
              <Text>R$ {(Number(item.price) * item.quantity).toFixed(2)}</Text>
            </View>
          )}
        />
        <View style={styles.divider} />
        <View style={styles.totalRow}>
          <Text>Subtotal</Text>
          <Text>R$ {subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text>Taxa de Serviço (10%)</Text>
          <Text>R$ {serviceFee.toFixed(2)}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.finalTotalRow}>
          <Text style={styles.totalLabel}>Total a Pagar</Text>
          <Text style={styles.totalValue}>R$ {total.toFixed(2)}</Text>
        </View>
      </Card>
      <AppButton title="Confirmar Pagamento" onPress={() => { /* Lógica de pagamento */ }} style={styles.payButton} />
    </ScreenContainer>
  );
}

// Adicione os estilos...
const styles = StyleSheet.create({
    container: { justifyContent: 'space-between' },
    title: { ...theme.typography.h2, textAlign: 'center', marginBottom: 8 },
    table: { ...theme.typography.body, textAlign: 'center', marginBottom: 16, color: theme.colors.textSecondary },
    itemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
    divider: { height: 1, backgroundColor: theme.colors.border, marginVertical: 8 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
    finalTotalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
    totalLabel: { fontWeight: 'bold', fontSize: 18 },
    totalValue: { fontWeight: 'bold', fontSize: 18, color: theme.colors.primary },
    payButton: { marginTop: 16 }
});