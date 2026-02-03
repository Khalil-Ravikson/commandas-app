// src/screens/MesasScreen.tsx
import React, { useCallback } from 'react'; // Importe o useCallback
import { View, Text, StyleSheet, FlatList, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'; // ✅ 1. IMPORTE a ferramenta certa
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMesas } from '../contexts/mesaContext';
import { RootStackParamList } from '../../App';
import { ScreenContainer, AppButton, Card } from '../components';
import { theme } from '../styles/theme';
import { Mesa } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ListaMesas'>;

export default function MesasScreen({ navigation }: Props) {
  const { state, fetchMesas, deleteMesa } = useMesas();

  // ✅ 2. SUBSTITUA o useEffect antigo por este useFocusEffect
  useFocusEffect(
    useCallback(() => {
      // Esta função será executada toda vez que a tela entrar em foco.
      console.log('[SYNC] Tela de mesas focada. Buscando dados atualizados...');
      fetchMesas();

      // Você pode retornar uma função de limpeza se precisar
      // return () => console.log('Tela de mesas perdeu o foco.');
    }, []) // O array de dependências vazio garante que a função não seja recriada desnecessariamente
  );

  const handleMesaPress = (mesa: Mesa) => {
    navigation.navigate('Comanda', { 
        mesaId: mesa.id, 
        orderId: mesa.active_order_id 
    });
  };

  const confirmDelete = (mesa: Mesa) => {
    Alert.alert(
      'Confirmar Exclusão',
      `Tem certeza que deseja excluir a mesa "${mesa.number}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => deleteMesa(mesa.id) },
      ]
    );
  };

  const renderMesa = ({ item }: { item: Mesa }) => (
    <Card style={styles.card}>
      <TouchableOpacity style={styles.cardContent} onPress={() => handleMesaPress(item)}>
        <View style={[styles.statusIndicator, { backgroundColor: item.status === 'available' ? theme.colors.success : theme.colors.warning }]} />
        <Text style={styles.mesaNumber}>{item.number}</Text>
        <Text style={styles.mesaStatus}>{item.status}</Text>
      </TouchableOpacity>
      <View style={styles.actions}>
        <AppButton title="Editar" onPress={() => navigation.navigate('AddEditMesa', { mesa: item })} variant="secondary" style={styles.actionButton} />
        <AppButton title="X" onPress={() => confirmDelete(item)} variant="danger" style={styles.deleteButton} />
      </View>
    </Card>
  );

  return (
    <ScreenContainer>
      <AppButton
        title="Adicionar Nova Mesa"
        onPress={() => navigation.navigate('AddEditMesa', {})}
        style={styles.addButton}
      />
      {state.loading && state.mesas.length === 0 ? <ActivityIndicator size="large" /> : (
        <FlatList
          data={state.mesas}
          renderItem={renderMesa}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          onRefresh={fetchMesas}
          refreshing={state.loading}
        />
      )}
    </ScreenContainer>
  );
}

// Seus estilos continuam os mesmos
const styles = StyleSheet.create({
  addButton: { marginBottom: theme.spacing.md },
  card: { flex: 1, margin: theme.spacing.sm },
  cardContent: { alignItems: 'center', paddingBottom: theme.spacing.sm, minHeight: 60 },
  statusIndicator: { width: 12, height: 12, borderRadius: 6, position: 'absolute', top: 0, right: 0 },
  mesaNumber: { ...theme.typography.h1, color: theme.colors.textPrimary },
  mesaStatus: { ...theme.typography.caption },
  actions: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: theme.spacing.sm, borderTopWidth: 1, borderTopColor: theme.colors.border },
  actionButton: { flex: 1, marginRight: theme.spacing.sm, paddingVertical: 8 },
  deleteButton: { paddingHorizontal: 16, paddingVertical: 8 }
});