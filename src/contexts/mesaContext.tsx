import React, { createContext, Dispatch, ReactNode, useContext, useReducer } from "react";
import { Mesa } from "../types";
import { MesaActions, mesaReducer, MesaState } from "../reducers/mesaReducer";
import api from '../services/api';

type MesaContextType = {
  state: MesaState;
  fetchMesas: () => Promise<void>;
  addMesa: (number: string, capacity: number) => Promise<void>;
  editMesa: (mesa: Mesa) => Promise<void>;
  deleteMesa: (id: number) => Promise<void>;
};

const initialState: MesaState = { loading: false, error: null, mesas: [] };
export const MesaContext = createContext<MesaContextType | null>(null);

export const MesaProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(mesaReducer, initialState);

  const fetchMesas = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const response = await api.get<Mesa[]>('/tables');
    dispatch({ type: 'SET_MESAS', payload: response.data });
  };
  const addMesa = async (number: string, capacity: number) => {
    const response = await api.post<Mesa>('/tables', { number, capacity });
    dispatch({ type: 'ADD_MESA', payload: response.data });
  };
  const editMesa = async (mesa: Mesa) => {
    const response = await api.put<Mesa>(`/tables/${mesa.id}`, { number: mesa.number, capacity: mesa.capacity, status: mesa.status });
    dispatch({ type: 'EDIT_MESA', payload: response.data });
  };
  const deleteMesa = async (id: number) => {
    await api.delete(`/tables/${id}`);
    dispatch({ type: 'REMOVE_MESA', payload: { id } });
  };

  return (
    <MesaContext.Provider value={{ state, fetchMesas, addMesa, editMesa, deleteMesa }}>
      {children}
    </MesaContext.Provider>
  );
};
export const useMesas = () => useContext(MesaContext)!;