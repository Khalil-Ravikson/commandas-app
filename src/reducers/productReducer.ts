// src/reducers/productReducer.ts
import { Produto } from '../types';

export interface ProductState {
  loading: boolean;
  error: string | null;
  allProducts: Produto[];
  filteredProducts: Produto[];
  categories: string[];
  activeCategory: string;
}

export type ProductActions =
  | { type: 'SET_LOADING' }
  | { type: 'SET_PRODUCTS_SUCCESS'; payload: Produto[] }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'FILTER_BY_CATEGORY'; payload: string };

export const productReducer = (state: ProductState, action: ProductActions): ProductState => {
  switch (action.type) {
    case 'SET_LOADING': return { ...state, loading: true };
    case 'SET_PRODUCTS_SUCCESS':
      // Extrai categorias únicas dos produtos recebidos
      const categories = ['todos', ...new Set(action.payload.map(p => p.category))];
      return {
        ...state,
        loading: false,
        allProducts: action.payload,
        filteredProducts: action.payload,
        categories: categories,
        activeCategory: 'todos',
      };
    case 'SET_ERROR': return { ...state, loading: false, error: action.payload };
    case 'FILTER_BY_CATEGORY':
      const filtered = action.payload === 'todos'
        ? state.allProducts
        : state.allProducts.filter(p => p.category === action.payload);
      return { ...state, activeCategory: action.payload, filteredProducts: filtered };
    default: return state;
  }
};