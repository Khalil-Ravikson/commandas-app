// src/screens/ComandaScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import { useComandas } from '../contexts/ComandaContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { ScreenContainer, AppButton, Card } from '../components';
import { theme } from '../styles/theme';
import { ComandaItem } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Comanda'>;

export default function ComandaScreen({ route, navigation }: Props) {
    // A ÚNICA fonte da verdade para esta tela são os parâmetros da rota.
    const { orderId, mesaId } = route.params;
    const { state, fetchComanda, createComanda, clearComanda } = useComandas();

    useEffect(() => {
        // Regra 1: Se um ID de comanda foi passado, busca os detalhes.
        if (orderId) {
            fetchComanda(orderId);
        }

        // Regra 2: SEMPRE que o usuário sair desta tela, limpa o estado da comanda ativa.
        // Isso previne o bug de ver os dados da Mesa 01 na Mesa 02.
        return () => {
            console.log('[CLEANUP] Saindo da tela da comanda. Limpando estado...');
            clearComanda();
        };
    }, [orderId]); // O efeito depende APENAS do orderId para ser re-executado.

    const handleCreateComanda = async () => {
        if (!mesaId) return; // Segurança
        const novaComanda = await createComanda(mesaId);
        if (novaComanda) {
            // A única ação é atualizar o parâmetro da rota. A tela vai re-renderizar
            // e o useEffect acima vai cuidar de buscar os novos dados.
            navigation.setParams({ orderId: novaComanda.id });
        } else {
            Alert.alert("Erro", "Não foi possível criar a comanda.");
        }
    };

    const renderItem = ({ item }: { item: ComandaItem }) => (
        <Card style={styles.itemCard}>
            <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.quantity}x {item.product_name}</Text>
                <Text style={styles.itemPrice}>R$ {Number(item.price).toFixed(2)} cada</Text>
            </View>
            <Text style={styles.itemTotal}>R$ {(Number(item.quantity) * Number(item.price)).toFixed(2)}</Text>
        </Card>
    );

    // --- RENDERIZAÇÃO INTELIGENTE E SEM AMBIGUIDADE ---

    // 1. Se estamos carregando algo, mostre o indicador.
    if (state.loading) {
        return <ScreenContainer style={styles.centered}><ActivityIndicator size="large" color={theme.colors.primary} /></ScreenContainer>;
    }

    // 2. Se um orderId FOI PASSADO e o state.comanda JÁ ESTÁ CARREGADO, mostra os detalhes.
    // Esta é a única condição para ver uma comanda.
    if (orderId && state.comanda) {
        return (
            <ScreenContainer>
                <FlatList
                    data={state.comanda.items}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => item?.id?.toString() ?? index.toString()}
                    ListHeaderComponent={
                        <View>
                            <Text style={styles.title}>Comanda da Mesa {state.comanda.table_number}</Text>
                            <AppButton title="Adicionar Novo Item" onPress={() => navigation.navigate('ProductSelection', { orderId: state.comanda!.id })} />
                        </View>
                    }
                    ListFooterComponent={
                        <View style={styles.footer}>
                            <View style={styles.totalRow}>
                                <Text style={styles.totalLabel}>Total</Text>
                                <Text style={styles.totalValue}>R$ {Number(state.comanda.total).toFixed(2)}</Text>
                            </View>
                            <AppButton title="Finalizar / Pagar" onPress={() => navigation.navigate('Checkout', { comanda: state.comanda! })} style={{marginTop: 16}} />
                        </View>
                    }
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>Nenhum item na comanda ainda.</Text>
                    }
                />
            </ScreenContainer>
        );
    }

    // 3. Em QUALQUER outro caso (sem orderId, ou comanda ainda não carregada), mostra a tela para criar.
    return (
        <ScreenContainer style={styles.centered}>
            <Text style={styles.emptyText}>Esta mesa está livre.</Text>
            <AppButton title="Abrir Nova Comanda" onPress={handleCreateComanda} />
        </ScreenContainer>
    );
}

// Seus estilos continuam os mesmos
const styles = StyleSheet.create({
    centered: { justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { ...theme.typography.h1, textAlign: 'center', marginBottom: theme.spacing.lg },
    itemCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.md },
    itemName: { ...theme.typography.body, fontWeight: 'bold' },
    itemPrice: { ...theme.typography.caption },
    itemTotal: { ...theme.typography.h2, fontSize: 18 },
    footer: { marginTop: theme.spacing.lg, paddingTop: theme.spacing.md, borderTopWidth: 1, borderColor: theme.colors.border },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
    totalLabel: { ...theme.typography.h2, color: theme.colors.textSecondary },
    totalValue: { ...theme.typography.h1 },
    emptyText: { textAlign: 'center', marginTop: 40, marginBottom: 20, color: theme.colors.textSecondary, fontSize: 16 }
});