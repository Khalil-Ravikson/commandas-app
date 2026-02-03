// src/contexts/ProductContext.tsx
import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import { ProductActions, productReducer, ProductState } from '../reducers/productReducer';
import api from '../services/api';

type ProductContextType = {
  state: ProductState;
  fetchProducts: () => Promise<void>;
  filterByCategory: (category: string) => void;
};

const initialState: ProductState = {
  loading: false, error: null, allProducts: [], filteredProducts: [], categories: [], activeCategory: 'todos',
};
export const ProductContext = createContext<ProductContextType | null>(null);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const fetchProducts = async () => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const response = await api.get('/products');
      dispatch({ type: 'SET_PRODUCTS_SUCCESS', payload: response.data });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao buscar produtos.' });
    }
  };

  const filterByCategory = (category: string) => {
    dispatch({ type: 'FILTER_BY_CATEGORY', payload: category });
  };

  return (
    <ProductContext.Provider value={{ state, fetchProducts, filterByCategory }}>
      {children}
    </ProductContext.Provider>
  );
};
export const useProducts = () => useContext(ProductContext)!;