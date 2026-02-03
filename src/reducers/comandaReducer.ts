// src/reducers/comandaReducer.ts
import { Comanda, ComandaItem } from '../types';

export interface ComandaState {
  loading: boolean;
  error: string | null;
  comanda: Comanda | null; // A comanda atualmente ativa/selecionada
}

export type ComandaActions =
  | { type: 'SET_LOADING' }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_COMANDA'; payload: Comanda }
  | { type: 'CLEAR_COMANDA' }; // ✅ NOVA AÇÃO PARA LIMPAR O ESTADO

export const comandaReducer = (state: ComandaState, action: ComandaActions): ComandaState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_COMANDA':
      return { ...state, loading: false, error: null, comanda: action.payload };
    
    // ✅ NOVO CASE: Retorna o estado da comanda para o inicial (nulo)
    case 'CLEAR_COMANDA':
      return { ...state, comanda: null, loading: false, error: null };
      
    default:
      return state;
  }
};