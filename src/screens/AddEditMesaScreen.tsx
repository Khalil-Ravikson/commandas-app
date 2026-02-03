// src/screens/AddEditMesaScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMesas } from '../contexts/mesaContext';
import { RootStackParamList } from '../../App';
import { ScreenContainer, AppButton, AppTextInput } from '../components';
import { theme } from '../styles/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AddEditMesa'>;

export default function AddEditMesaScreen({ route, navigation }: Props) {
  const { mesa } = route.params;
  const isEditing = !!mesa; // Se o objeto mesa existe, estamos editando

  const { addMesa, editMesa, state } = useMesas();
  const [number, setNumber] = React.useState(mesa?.number || '');
  const [capacity, setCapacity] = React.useState(mesa?.capacity?.toString() || '');

  const handleSave = async () => {
    const capacityNum = parseInt(capacity, 10) || 0;
    try {
      if (isEditing) {
        await editMesa({ ...mesa, number, capacity: capacityNum });
      } else {
        await addMesa(number, capacityNum);
      }
      navigation.goBack();
    } catch (error) {
      alert('Erro Não foi possível salvar a mesa.');
    }
  };

  return (
    <ScreenContainer>
      <Text style={styles.label}>Número ou Nome da Mesa</Text>
      <AppTextInput
        placeholder="Ex: 05, Varanda, Balcão"
        value={number}
        onChangeText={setNumber}
      />
      <Text style={styles.label}>Capacidade de Pessoas</Text>
      <AppTextInput
        placeholder="Ex: 4"
        value={capacity}
        onChangeText={setCapacity}
        keyboardType="number-pad"
      />
      <View style={styles.spacer} />
      <AppButton
        title={isEditing ? 'Salvar Alterações' : 'Criar Mesa'}
        onPress={handleSave}
        loading={state.loading}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  label: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  spacer: {
    flex: 1,
  },
});