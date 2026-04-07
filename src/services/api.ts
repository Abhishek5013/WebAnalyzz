import axios from 'axios';
import { Ticket } from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const ticketService = {
  getAll: async (params?: { search?: string; status?: string; priority?: string }) => {
    const res = await api.get('/tickets', { params });
    return res.data as { tickets: Ticket[]; total: number };
  },

  getById: async (id: string) => {
    const res = await api.get(`/tickets/${id}`);
    return res.data as Ticket;
  },

  create: async (data: Partial<Ticket>) => {
    const res = await api.post('/tickets', data);
    return res.data as Ticket;
  },

  update: async (id: string, data: Partial<Ticket>) => {
    const res = await api.put(`/tickets/${id}`, data);
    return res.data as Ticket;
  },

  delete: async (id: string) => {
    const res = await api.delete(`/tickets/${id}`);
    return res.data;
  },
};
