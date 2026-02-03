// src/contexts/ComandaContext.tsx
import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import { Comanda } from '../types';
import { ComandaActions, comandaReducer, ComandaState } from '../reducers/comandaReducer';
import api from '../services/api';
import { useMesas } from './mesaContext';

type ComandaContextType = {
  state: ComandaState;
  fetchComanda: (orderId: number) => Promise<void>;
  createComanda: (tableId: number) => Promise<Comanda | null>;
  addItemToComanda: (orderId: number, productId: number, quantity: number) => Promise<void>;
  clearComanda: () => void; // ✅ EXPORTANDO A NOVA FUNÇÃO
};

export const ComandaContext = createContext<ComandaContextType | null>(null);

const initialState: ComandaState = {
  loading: false,
  error: null,
  comanda: null,
};

export const ComandaProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(comandaReducer, initialState);
  const mesasContext = useMesas();

  const fetchComanda = async (orderId: number) => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const response = await api.get<Comanda>(`/orders/${orderId}`);
      dispatch({ type: 'SET_COMANDA', payload: response.data });
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao buscar detalhes da comanda.' });
    }
  };

  const createComanda = async (tableId: number) => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const response = await api.post<Comanda>('/orders', { table_id: tableId });
      dispatch({ type: 'SET_COMANDA', payload: response.data });
      if (mesasContext) {
        await mesasContext.fetchMesas();
      }
      return response.data;
    } catch (e) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao criar comanda.' });
      return null;
    }
  };

  const addItemToComanda = async (orderId: number, productId: number, quantity: number) => {
    try {
      const response = await api.post<Comanda>(`/orders/${orderId}/items`, {
        product_id: productId,
        quantity,
      });
      dispatch({ type: 'SET_COMANDA', payload: response.data });
    } catch (error) {
        console.error("Erro ao adicionar item:", error);
        throw new Error("Não foi possível adicionar o item.");
    }
  };

  // ✅ NOVA FUNÇÃO: Apenas despacha a ação para o reducer
  const clearComanda = () => {
    dispatch({ type: 'CLEAR_COMANDA' });
  };

  return (
    <ComandaContext.Provider
      value={{
        state,
        fetchComanda,
        createComanda,
        addItemToComanda,
        clearComanda, // Disponibilizando a função
      }}
    >
      {children}
    </ComandaContext.Provider>
  );
};

export const useComandas = () => useContext(ComandaContext)!;