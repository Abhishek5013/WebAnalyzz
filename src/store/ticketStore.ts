import { create } from 'zustand';
import { Ticket } from '../types';
import { MOCK_TICKETS } from '../data/mockData';

interface TicketStore {
  tickets: Ticket[];
  selectedTicket: Ticket | null;
  searchQuery: string;
  statusFilter: string;
  priorityFilter: string;
  isCreateModalOpen: boolean;
  isKBPanelOpen: boolean;
  sidebarCollapsed: boolean;
  activeView: string;
  activeModule: 'tickets' | 'live-chat' | 'capacity';

  setSelectedTicket: (ticket: Ticket | null) => void;
  setSearchQuery: (q: string) => void;
  setStatusFilter: (s: string) => void;
  setPriorityFilter: (p: string) => void;
  openCreateModal: () => void;
  closeCreateModal: () => void;
  toggleKBPanel: () => void;
  toggleSidebar: () => void;
  setActiveView: (v: string) => void;
  setActiveModule: (m: 'tickets' | 'live-chat' | 'capacity') => void;
  addTicket: (ticket: Ticket) => void;
  updateTicket: (id: string, updates: Partial<Ticket>) => void;
  deleteTicket: (id: string) => void;
  filteredTickets: () => Ticket[];
}

export const useTicketStore = create<TicketStore>((set, get) => ({
  tickets: MOCK_TICKETS,
  selectedTicket: MOCK_TICKETS[0],
  searchQuery: '',
  statusFilter: 'all',
  priorityFilter: 'all',
  isCreateModalOpen: false,
  isKBPanelOpen: false,
  sidebarCollapsed: false,
  activeView: 'My Tickets',
  activeModule: 'tickets',

  setSelectedTicket: (ticket) => set({ selectedTicket: ticket }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  setStatusFilter: (s) => set({ statusFilter: s }),
  setPriorityFilter: (p) => set({ priorityFilter: p }),
  openCreateModal: () => set({ isCreateModalOpen: true }),
  closeCreateModal: () => set({ isCreateModalOpen: false }),
  toggleKBPanel: () => set((s) => ({ isKBPanelOpen: !s.isKBPanelOpen })),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setActiveView: (v) => set({ activeView: v }),
  setActiveModule: (m) => set({ activeModule: m }),

  addTicket: (ticket) => set((s) => ({ tickets: [ticket, ...s.tickets] })),
  updateTicket: (id, updates) =>
    set((s) => ({
      tickets: s.tickets.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      selectedTicket:
        s.selectedTicket?.id === id
          ? { ...s.selectedTicket, ...updates }
          : s.selectedTicket,
    })),
  deleteTicket: (id) =>
    set((s) => ({
      tickets: s.tickets.filter((t) => t.id !== id),
      selectedTicket: s.selectedTicket?.id === id ? null : s.selectedTicket,
    })),

  filteredTickets: () => {
    const { tickets, searchQuery, statusFilter, priorityFilter, activeView } = get();
    return tickets.filter((t) => {
      const matchesSearch =
        !searchQuery ||
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || t.priority === priorityFilter;
      const matchesView =
        activeView === 'All Tickets' ||
        (activeView === 'My Tickets') ||
        (activeView === 'High Priority' && (t.priority === 'high' || t.priority === 'urgent')) ||
        (activeView === 'Past Due') ||
        (activeView === 'Unassigned' && !t.assigned_to);
      return matchesSearch && matchesStatus && matchesPriority && matchesView;
    });
  },
}));
