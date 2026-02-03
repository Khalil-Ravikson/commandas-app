// src/types/index.ts
export type MesaStatus = 'available' | 'occupied' | 'reserved' | 'unavailable';
export type ComandaStatus = 'open' | 'closed' | 'cancelled';
export type PagamentoStatus = 'pending' | 'paid' | 'failed';

export interface Produto {
  id: number;
  name: string;
  category: string;
  price: string;
  quantity: number;
  min_stock?: number;
}

export interface Mesa {
  id: number;
  number: string;
  status: MesaStatus;
  capacity?: number;
  active_order_id?: number;
  
}

export interface ComandaItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: string;
  product_name?: string;
}

export interface Comanda {
  id: number;
  table_id: number;
  status: ComandaStatus;
  total: string;
  payment_method?: string;
  payment_status: PagamentoStatus;
  created_at: string;
  updated_at: string;
  items: ComandaItem[];
  table_number?: string;
}