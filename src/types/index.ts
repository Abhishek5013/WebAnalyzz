export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'done' | 'in_progress' | 'in_queue' | 'missed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assigned_to: string;
  assigned_avatar?: string;
  reporter: string;
  reporter_avatar?: string;
  project: string;
  ticket_type: 'task' | 'bug' | 'feature' | 'support';
  tags: string[];
  created_at: string;
  updated_at: string;
  replies?: TicketReply[];
  linked_tickets?: number;
}

export interface TicketReply {
  id: string;
  author: string;
  author_avatar?: string;
  content: string;
  created_at: string;
  attachments?: { name: string; date: string }[];
}

export interface Agent {
  id: string;
  name: string;
  avatar?: string;
  status: 'online' | 'offline';
  active_chats: number;
  chat_limit: number;
}

export interface Visitor {
  id: string;
  email: string;
  status: 'unclaimed' | 'in_progress' | 'online' | 'inactive';
  page: string;
  source: string;
  assignee?: string;
  assignee_avatar?: string;
}
