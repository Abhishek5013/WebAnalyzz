import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createDB() {
  const db = new Database(path.join(__dirname, 'helpdesk.db'));

  db.exec(`
    CREATE TABLE IF NOT EXISTS tickets (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT NOT NULL DEFAULT 'todo',
      priority TEXT NOT NULL DEFAULT 'medium',
      assigned_to TEXT,
      assigned_avatar TEXT,
      reporter TEXT,
      reporter_avatar TEXT,
      project TEXT DEFAULT 'Administrative',
      ticket_type TEXT DEFAULT 'task',
      tags TEXT DEFAULT '[]',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

  return db;
}

const SEED_TICKETS = [
  {
    id: 'OPS-102',
    title: 'Laudantium neque veritatis',
    description: 'Ex beatae aliquid molitia. Enim doloremque molestiae voluptatem recusandae. Maxime beatae nostrum ut. Deserunt totam aut nihil quo beatae.',
    status: 'todo',
    priority: 'medium',
    assigned_to: 'Allie Harmon',
    assigned_avatar: 'AH',
    reporter: 'Allie Harmon',
    reporter_avatar: 'AH',
    project: 'Administrative',
    ticket_type: 'task',
    tags: '[]',
    created_at: '2022-11-14T12:32:00Z',
    updated_at: '2022-11-14T12:32:00Z',
  },
  {
    id: 'APPS-216',
    title: 'Soluta quam velit',
    description: 'Soluta quam velit description content.',
    status: 'todo',
    priority: 'high',
    assigned_to: 'Danny Amacher',
    assigned_avatar: 'DA',
    reporter: 'Allie Harmon',
    reporter_avatar: 'AH',
    project: 'Operations',
    ticket_type: 'bug',
    tags: '["urgent"]',
    created_at: '2022-06-02T10:00:00Z',
    updated_at: '2022-06-02T10:00:00Z',
  },
  {
    id: 'APPS-217',
    title: 'Molestiae saepe illum',
    description: 'Molestiae saepe illum description.',
    status: 'todo',
    priority: 'low',
    assigned_to: 'Allie Harmon',
    assigned_avatar: 'AH',
    reporter: 'Danny Amacher',
    reporter_avatar: 'DA',
    project: 'Operations',
    ticket_type: 'task',
    tags: '[]',
    created_at: '2022-06-01T10:00:00Z',
    updated_at: '2022-06-01T10:00:00Z',
  },
  {
    id: 'APPS-218',
    title: 'Dignissimos maiores porro',
    description: 'Dignissimos maiores porro description.',
    status: 'todo',
    priority: 'low',
    assigned_to: 'Allie Harmon',
    assigned_avatar: 'AH',
    reporter: 'Danny Amacher',
    reporter_avatar: 'DA',
    project: 'Administrative',
    ticket_type: 'support',
    tags: '[]',
    created_at: '2022-05-31T10:00:00Z',
    updated_at: '2022-05-31T10:00:00Z',
  },
  {
    id: 'APPS-219',
    title: 'Quaerat dolor maxime',
    description: 'Quaerat dolor maxime et eos.',
    status: 'in_progress',
    priority: 'high',
    assigned_to: 'Chris Sims',
    assigned_avatar: 'CS',
    reporter: 'Allie Harmon',
    reporter_avatar: 'AH',
    project: 'Administrative',
    ticket_type: 'feature',
    tags: '["important"]',
    created_at: '2022-05-28T10:00:00Z',
    updated_at: '2022-05-28T10:00:00Z',
  },
  {
    id: 'APPS-220',
    title: 'Voluptas amet consequatur',
    description: 'Voluptas amet consequatur minima necessitatibus.',
    status: 'in_queue',
    priority: 'urgent',
    assigned_to: 'Brandon Butler',
    assigned_avatar: 'BB',
    reporter: 'Allie Harmon',
    reporter_avatar: 'AH',
    project: 'Operations',
    ticket_type: 'bug',
    tags: '["critical"]',
    created_at: '2022-05-27T10:00:00Z',
    updated_at: '2022-05-27T10:00:00Z',
  },
  {
    id: 'APPS-221',
    title: 'Nihil porro repudiandae',
    description: 'Nihil porro repudiandae description.',
    status: 'todo',
    priority: 'low',
    assigned_to: 'Allie Harmon',
    assigned_avatar: 'AH',
    reporter: 'Danny Amacher',
    reporter_avatar: 'DA',
    project: 'Operations',
    ticket_type: 'feature',
    tags: '[]',
    created_at: '2022-05-31T09:00:00Z',
    updated_at: '2022-05-31T09:00:00Z',
  },
  {
    id: 'APPS-222',
    title: 'Eaque praesentium laboriosam',
    description: 'Eaque praesentium laboriosam distinctio.',
    status: 'missed',
    priority: 'high',
    assigned_to: 'Bas Slats',
    assigned_avatar: 'BS',
    reporter: 'Danny Amacher',
    reporter_avatar: 'DA',
    project: 'Administrative',
    ticket_type: 'support',
    tags: '[]',
    created_at: '2022-05-26T10:00:00Z',
    updated_at: '2022-05-26T10:00:00Z',
  },
  {
    id: 'APPS-223',
    title: 'Ut sapiente sunt omnis',
    description: 'Ut sapiente sunt omnis description.',
    status: 'done',
    priority: 'low',
    assigned_to: 'Allie Harmon',
    assigned_avatar: 'AH',
    reporter: 'Danny Amacher',
    reporter_avatar: 'DA',
    project: 'Operations',
    ticket_type: 'task',
    tags: '[]',
    created_at: '2022-05-29T10:00:00Z',
    updated_at: '2022-05-29T10:00:00Z',
  },
  {
    id: 'APPS-224',
    title: 'Aspernatur cumque rerum',
    description: 'Aspernatur cumque rerum description.',
    status: 'todo',
    priority: 'medium',
    assigned_to: 'Allie Harmon',
    assigned_avatar: 'AH',
    reporter: 'Danny Amacher',
    reporter_avatar: 'DA',
    project: 'Administrative',
    ticket_type: 'task',
    tags: '[]',
    created_at: '2022-05-30T10:00:00Z',
    updated_at: '2022-05-30T10:00:00Z',
  },
];

export function seedDB(db) {
  const count = db.prepare('SELECT COUNT(*) as n FROM tickets').get();
  if (count.n === 0) {
    const insert = db.prepare(`
      INSERT INTO tickets (id, title, description, status, priority, assigned_to, assigned_avatar, reporter, reporter_avatar, project, ticket_type, tags, created_at, updated_at)
      VALUES (@id, @title, @description, @status, @priority, @assigned_to, @assigned_avatar, @reporter, @reporter_avatar, @project, @ticket_type, @tags, @created_at, @updated_at)
    `);
    const insertMany = db.transaction((tickets) => {
      for (const t of tickets) insert.run(t);
    });
    insertMany(SEED_TICKETS);
    console.log(`✅ Seeded ${SEED_TICKETS.length} tickets`);
  }
}
