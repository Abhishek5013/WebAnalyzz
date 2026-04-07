import { Router } from 'express';

export default function ticketRoutes(db) {
  const router = Router();

  // GET /api/tickets - list with optional search & filter
  router.get('/', (req, res) => {
    try {
      const { search, status, priority, limit = 50, offset = 0 } = req.query;
      let query = 'SELECT * FROM tickets WHERE 1=1';
      const params = [];

      if (search) {
        query += ' AND (title LIKE ? OR id LIKE ?)';
        params.push(`%${search}%`, `%${search}%`);
      }
      if (status && status !== 'all') {
        query += ' AND status = ?';
        params.push(status);
      }
      if (priority && priority !== 'all') {
        query += ' AND priority = ?';
        params.push(priority);
      }

      query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
      params.push(Number(limit), Number(offset));

      const tickets = db.prepare(query).all(...params);
      const total = db.prepare('SELECT COUNT(*) as n FROM tickets').get().n;

      res.json({ tickets: tickets.map(parseTicket), total });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // GET /api/tickets/:id
  router.get('/:id', (req, res) => {
    try {
      const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(req.params.id);
      if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
      res.json(parseTicket(ticket));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST /api/tickets
  router.post('/', (req, res) => {
    try {
      const { title, description, status = 'todo', priority = 'medium', assigned_to, project, ticket_type, tags } = req.body;
      if (!title) return res.status(400).json({ error: 'Title is required' });

      const id = `APPS-${Math.floor(Math.random() * 900) + 100}`;
      const now = new Date().toISOString();

      db.prepare(`
        INSERT INTO tickets (id, title, description, status, priority, assigned_to, reporter, project, ticket_type, tags, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(id, title, description || '', status, priority, assigned_to || '', 'Danny Amacher', project || 'Administrative', ticket_type || 'task', JSON.stringify(tags || []), now, now);

      const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
      res.status(201).json(parseTicket(ticket));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // PUT /api/tickets/:id
  router.put('/:id', (req, res) => {
    try {
      const existing = db.prepare('SELECT * FROM tickets WHERE id = ?').get(req.params.id);
      if (!existing) return res.status(404).json({ error: 'Ticket not found' });

      const updates = { ...req.body, updated_at: new Date().toISOString() };
      if (updates.tags && Array.isArray(updates.tags)) {
        updates.tags = JSON.stringify(updates.tags);
      }

      const fields = Object.keys(updates).filter(k => k !== 'id');
      const setClause = fields.map(f => `${f} = ?`).join(', ');
      const values = fields.map(f => updates[f]);

      db.prepare(`UPDATE tickets SET ${setClause} WHERE id = ?`).run(...values, req.params.id);
      const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(req.params.id);
      res.json(parseTicket(ticket));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // DELETE /api/tickets/:id
  router.delete('/:id', (req, res) => {
    try {
      const existing = db.prepare('SELECT * FROM tickets WHERE id = ?').get(req.params.id);
      if (!existing) return res.status(404).json({ error: 'Ticket not found' });
      db.prepare('DELETE FROM tickets WHERE id = ?').run(req.params.id);
      res.json({ message: 'Ticket deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}

function parseTicket(t) {
  return {
    ...t,
    tags: (() => { try { return JSON.parse(t.tags || '[]'); } catch { return []; } })(),
  };
}
