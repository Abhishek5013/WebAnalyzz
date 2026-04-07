import React, { useState } from 'react';
import { ChevronDown, Calendar, Plus, ChevronRight } from 'lucide-react';
import { Ticket } from '../../types';
import { Avatar } from '../common/Avatar';
import { StatusBadge } from '../common/StatusBadge';
import { useTicketStore } from '../../store/ticketStore';

interface TicketMetaProps {
  ticket: Ticket;
}

const AccordionSection: React.FC<{ title: string; count?: number; children?: React.ReactNode }> = ({
  title,
  count,
  children,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-[#DDE6ED]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-xs font-semibold text-[#627D98] uppercase tracking-wider hover:bg-[#F7FAFC] transition-colors"
      >
        <span>{title}{count ? ` ${count}` : ''}</span>
        <ChevronRight size={14} className={`transition-transform ${open ? 'rotate-90' : ''}`} />
      </button>
      {open && children && <div className="px-4 pb-3">{children}</div>}
    </div>
  );
};

const SelectField: React.FC<{
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}> = ({ label, value, options, onChange }) => (
  <div className="mb-3">
    <label className="block text-[11px] font-semibold text-[#627D98] uppercase tracking-wider mb-1">
      {label}
    </label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none px-3 py-1.5 text-sm text-[#334E68] bg-white border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] focus:border-[#0044BB] transition-all cursor-pointer"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown size={12} className="absolute right-2.5 top-2 text-[#9FB3C8] pointer-events-none" />
    </div>
  </div>
);

export const TicketMeta: React.FC<TicketMetaProps> = ({ ticket }) => {
  const { updateTicket } = useTicketStore();
  const [priority, setPriority] = useState(ticket.priority);
  const [status, setStatus] = useState(ticket.status);
  const [assignedTo, setAssignedTo] = useState(ticket.assigned_to);
  const [project, setProject] = useState(ticket.project);
  const [ticketType, setTicketType] = useState(ticket.ticket_type);
  const [dueDate, setDueDate] = useState('');
  const [tags, setTags] = useState<string[]>(ticket.tags || []);

  return (
    <div className="w-[260px] border-l border-[#DDE6ED] bg-white flex flex-col shrink-0 overflow-y-auto">
      {/* Status selector at top */}
      <div className="px-4 py-3 border-b border-[#DDE6ED] flex items-center justify-between">
        <div className="relative">
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as Ticket['status']);
              updateTicket(ticket.id, { status: e.target.value as Ticket['status'] });
            }}
            className="appearance-none px-3 py-1 text-xs font-semibold rounded-full pr-6 focus:outline-none cursor-pointer"
            style={{
              backgroundColor: status === 'todo' ? '#EBF8FF' : status === 'done' ? '#E6FFFA' : status === 'in_progress' ? '#EBF8FF' : '#F7FAFC',
              color: status === 'todo' ? '#3182CE' : status === 'done' ? '#319795' : status === 'in_progress' ? '#3182CE' : '#627D98',
            }}
          >
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
            <option value="in_queue">In Queue</option>
            <option value="missed">Missed</option>
          </select>
          <ChevronDown size={10} className="absolute right-2 top-1.5 pointer-events-none" style={{ color: 'currentColor' }} />
        </div>
        <button className="text-[#9FB3C8] hover:text-[#627D98] transition-colors">
          <span className="text-lg leading-none">×</span>
        </button>
      </div>

      {/* Fields */}
      <div className="px-4 py-3 flex flex-col gap-3">
        <SelectField
          label="Priority"
          value={priority}
          options={['low', 'medium', 'high', 'urgent']}
          onChange={(v) => {
            setPriority(v as Ticket['priority']);
            updateTicket(ticket.id, { priority: v as Ticket['priority'] });
          }}
        />

        <div className="mb-1">
          <div className="flex items-center justify-between mb-1">
            <label className="text-[11px] font-semibold text-[#627D98] uppercase tracking-wider">
              Assigned To
            </label>
            <button className="text-[10px] text-[#0044BB] hover:underline">Assign to me</button>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 border border-[#DDE6ED] rounded-lg bg-white">
            {ticket.assigned_avatar && <Avatar initials={ticket.assigned_avatar} size="xs" />}
            <span className="text-sm text-[#334E68] flex-1">{assignedTo}</span>
            <ChevronDown size={12} className="text-[#9FB3C8]" />
          </div>
        </div>

        <SelectField
          label="Project"
          value={project}
          options={['Administrative', 'Operations', 'IT Support', 'HR']}
          onChange={(v) => {
            setProject(v);
            updateTicket(ticket.id, { project: v });
          }}
        />

        <div className="mb-1">
          <label className="block text-[11px] font-semibold text-[#627D98] uppercase tracking-wider mb-1">
            Ticket Type
          </label>
          <div className="flex items-center gap-2 px-3 py-1.5 border border-[#DDE6ED] rounded-lg">
            <span className="text-xs">📋</span>
            <select
              value={ticketType}
              onChange={(e) => setTicketType(e.target.value as Ticket['ticket_type'])}
              className="flex-1 appearance-none text-sm text-[#334E68] bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="task">Task</option>
              <option value="bug">Bug</option>
              <option value="feature">Feature</option>
              <option value="support">Support</option>
            </select>
            <ChevronDown size={12} className="text-[#9FB3C8]" />
          </div>
        </div>

        <div className="mb-1">
          <label className="block text-[11px] font-semibold text-[#627D98] uppercase tracking-wider mb-1">
            Due Date
          </label>
          <div className="flex items-center gap-2 px-3 py-1.5 border border-[#DDE6ED] rounded-lg bg-white">
            <Calendar size={13} className="text-[#9FB3C8]" />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              placeholder="mm/dd/yyyy"
              className="flex-1 text-sm text-[#334E68] bg-transparent focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-1">
          <label className="block text-[11px] font-semibold text-[#627D98] uppercase tracking-wider mb-1">
            Reporter
          </label>
          <div className="flex items-center gap-2 px-3 py-1.5 border border-[#DDE6ED] rounded-lg">
            {ticket.reporter_avatar && <Avatar initials={ticket.reporter_avatar} size="xs" />}
            <span className="text-sm text-[#334E68]">{ticket.reporter}</span>
            <ChevronDown size={12} className="text-[#9FB3C8] ml-auto" />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#627D98] uppercase tracking-wider mb-1">
            Tags
          </label>
          <div className="flex flex-wrap gap-1">
            {tags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 bg-[#EBF8FF] text-[#0044BB] text-xs rounded-full">
                {tag}
              </span>
            ))}
            <button className="flex items-center gap-0.5 text-xs text-[#9FB3C8] hover:text-[#627D98] transition-colors">
              <Plus size={11} />
              Add Tag
            </button>
          </div>
        </div>
      </div>

      {/* Accordion sections */}
      <AccordionSection title="Tasks">
        <p className="text-xs text-[#9FB3C8]">No tasks yet.</p>
      </AccordionSection>
      <AccordionSection title="Collected Fields">
        <p className="text-xs text-[#9FB3C8]">No collected fields.</p>
      </AccordionSection>
      <AccordionSection title="Linked Tickets" count={ticket.linked_tickets}>
        <p className="text-xs text-[#9FB3C8]">{ticket.linked_tickets || 0} linked tickets</p>
      </AccordionSection>
      <AccordionSection title="History">
        <div className="space-y-2">
          <div className="text-xs text-[#627D98]">
            <span className="font-medium">{ticket.reporter}</span> created this ticket
          </div>
        </div>
      </AccordionSection>
    </div>
  );
};
