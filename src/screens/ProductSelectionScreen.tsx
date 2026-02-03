// src/screens/ProductSelectionScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, TextInput, Modal, Alert } from 'react-native';
import { useProducts } from '../contexts/ProductContext';
import { useComandas } from '../contexts/ComandaContext';
import { ScreenContainer, AppButton, Card } from '../components';
import { theme } from '../styles/theme';
import { Produto } from '../types';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductSelection'>;

export default function ProductSelectionScreen({ route, navigation }: Props) {
  const { orderId } = route.params;
  const { state: productState, fetchProducts, filterByCategory } = useProducts();
  const { addItemToComanda } = useComandas(); // Importe a função para adicionar item

  const [selectedProduct, setSelectedProduct] = useState<Produto | null>(null);
  const [quantity, setQuantity] = useState('1');

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddItem = async () => {
    if (!selectedProduct || !quantity || parseInt(quantity) <= 0) {
        Alert.alert("Erro", "Selecione um produto e uma quantidade válida.");
        return;
    }
    try {
        await addItemToComanda(orderId, selectedProduct.id, parseInt(quantity));
        setSelectedProduct(null); // Fecha o modal
        navigation.goBack(); // Volta para a tela da comanda
    } catch (error) {
        Alert.alert("Erro", "Não foi possível adicionar o item à comanda.");
    }
  };
  
  const renderProduct = ({ item }: { item: Produto }) => (
    <Card style={styles.productCard}>
        <TouchableOpacity onPress={() => { setSelectedProduct(item); setQuantity('1'); }}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>R$ {Number(item.price).toFixed(2)}</Text>
            <Text style={styles.productStock}>Estoque: {item.quantity}</Text>
        </TouchableOpacity>
    </Card>
  );

  return (
    <ScreenContainer>
        <View style={styles.filterContainer}>
            {productState.categories.map(cat => (
                <TouchableOpacity key={cat} onPress={() => filterByCategory(cat)} style={[styles.filterButton, productState.activeCategory === cat && styles.activeFilter]}>
                    <Text style={[styles.filterText, productState.activeCategory === cat && styles.activeFilterText]}>{cat}</Text>
                </TouchableOpacity>
            ))}
        </View>

        {productState.loading ? <ActivityIndicator size="large" color={theme.colors.primary} /> : (
            <FlatList
                data={productState.filteredProducts}
                renderItem={renderProduct}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
            />
        )}
        
        {/* Modal para selecionar quantidade */}
        <Modal transparent visible={!!selectedProduct} animationType="fade">
            <View style={styles.modalContainer}>
                <Card style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Adicionar {selectedProduct?.name}</Text>
                    <TextInput
                        style={styles.quantityInput}
                        value={quantity}
                        onChangeText={setQuantity}
                        keyboardType="number-pad"
                        textAlign="center"
                    />
                    <View style={styles.modalActions}>
                        <AppButton title="Cancelar" variant="secondary" onPress={() => setSelectedProduct(null)} style={{flex: 1, marginRight: 8}}/>
                        <AppButton title="Adicionar" onPress={handleAddItem} style={{flex: 1}}/>
                    </View>
                </Card>
            </View>
        </Modal>
    </ScreenContainer>
  );
}

// Adicione os estilos...
const styles = StyleSheet.create({
    filterContainer: { flexDirection: 'row', marginBottom: theme.spacing.md },
    filterButton: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: theme.colors.surface, marginRight: 8 },
    activeFilter: { backgroundColor: theme.colors.primary },
    filterText: { color: theme.colors.primary },
    activeFilterText: { color: theme.colors.surface },
    productCard: { flex: 1, margin: 4 },
    productName: { fontWeight: 'bold' },
    productPrice: { color: theme.colors.success, fontSize: 16, marginTop: 4 },
    productStock: { fontSize: 12, color: theme.colors.secondary, marginTop: 4 },
    modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)'},
    modalContent: { width: '80%', alignItems: 'center' },
    modalTitle: { ...theme.typography.h2, marginBottom: theme.spacing.md },
    quantityInput: { fontSize: 24, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 8, padding: 8, width: 100, marginBottom: theme.spacing.lg },
    modalActions: { flexDirection: 'row', width: '100%' }
});