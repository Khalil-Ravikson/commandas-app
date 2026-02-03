import { Mesa } from '../types';

export interface MesaState { loading: boolean; error: string | null; mesas: Mesa[]; }

export type MesaActions =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_MESAS'; payload: Mesa[] }
  | { type: 'ADD_MESA'; payload: Mesa }
  | { type: 'EDIT_MESA'; payload: Mesa }
  | { type: 'REMOVE_MESA'; payload: { id: number } };

export const mesaReducer = (state: MesaState, action: MesaActions): MesaState => {
  switch (action.type) {
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_ERROR': return { ...state, error: action.payload };
    case 'SET_MESAS': return { ...state, loading: false, error: null, mesas: action.payload };
    case 'ADD_MESA': return { ...state, mesas: [...state.mesas, action.payload] };
    case 'EDIT_MESA': return { ...state, mesas: state.mesas.map(m => (m.id === action.payload.id ? action.payload : m)) };
    case 'REMOVE_MESA': return { ...state, mesas: state.mesas.filter(m => m.id !== action.payload.id) };
    default: return state;
  }
};