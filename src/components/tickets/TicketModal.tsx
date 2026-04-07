import React, { useState } from 'react';
import { X, ChevronDown, ToggleLeft } from 'lucide-react';
import { useTicketStore } from '../../store/ticketStore';
import { generateId } from '../../utils/formatDate';

export const TicketModal: React.FC = () => {
  const { isCreateModalOpen, closeCreateModal, addTicket } = useTicketStore();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo' as const,
    priority: 'medium' as const,
    assigned_to: '',
    project: 'Administrative',
    ticket_type: 'task' as const,
    tags: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    addTicket({
      id: generateId(),
      ...formData,
      assigned_avatar: formData.assigned_to.slice(0, 2).toUpperCase() || 'DA',
      reporter: 'Danny Amacher',
      reporter_avatar: 'DA',
      tags: formData.tags ? formData.tags.split(',').map((t) => t.trim()) : [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    closeCreateModal();
    setFormData({
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      assigned_to: '',
      project: 'Administrative',
      ticket_type: 'task',
      tags: '',
    });
  };

  if (!isCreateModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={closeCreateModal}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DDE6ED]">
          <h2 className="text-base font-semibold text-[#102A43]">Create New Ticket</h2>
          <button
            onClick={closeCreateModal}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#9FB3C8] hover:bg-[#F7FAFC] hover:text-[#334E68] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ticket title..."
              required
              className="w-full px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] focus:border-[#0044BB] text-[#334E68] placeholder-[#A0AEC0] transition-all"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the issue..."
              rows={3}
              className="w-full px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] focus:border-[#0044BB] text-[#334E68] placeholder-[#A0AEC0] resize-none transition-all"
            />
          </div>

          {/* Row: Status + Priority */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1">
                Status
              </label>
              <div className="relative">
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full appearance-none px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] text-[#334E68] bg-white pr-7"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="in_queue">In Queue</option>
                  <option value="done">Done</option>
                  <option value="missed">Missed</option>
                </select>
                <ChevronDown size={12} className="absolute right-2.5 top-2.5 text-[#9FB3C8] pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1">
                Priority
              </label>
              <div className="relative">
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                  className="w-full appearance-none px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] text-[#334E68] bg-white pr-7"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
                <ChevronDown size={12} className="absolute right-2.5 top-2.5 text-[#9FB3C8] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Row: Project + Type */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1">
                Project
              </label>
              <div className="relative">
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full appearance-none px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] text-[#334E68] bg-white pr-7"
                >
                  <option>Administrative</option>
                  <option>Operations</option>
                  <option>IT Support</option>
                  <option>HR</option>
                </select>
                <ChevronDown size={12} className="absolute right-2.5 top-2.5 text-[#9FB3C8] pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1">
                Type
              </label>
              <div className="relative">
                <select
                  value={formData.ticket_type}
                  onChange={(e) => setFormData({ ...formData, ticket_type: e.target.value as any })}
                  className="w-full appearance-none px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] text-[#334E68] bg-white pr-7"
                >
                  <option value="task">Task</option>
                  <option value="bug">Bug</option>
                  <option value="feature">Feature</option>
                  <option value="support">Support</option>
                </select>
                <ChevronDown size={12} className="absolute right-2.5 top-2.5 text-[#9FB3C8] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Assigned to */}
          <div>
            <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1">
              Assigned To
            </label>
            <input
              type="text"
              value={formData.assigned_to}
              onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })}
              placeholder="Agent name..."
              className="w-full px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] text-[#334E68] placeholder-[#A0AEC0] transition-all"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="urgent, bug, customer..."
              className="w-full px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] text-[#334E68] placeholder-[#A0AEC0] transition-all"
            />
          </div>

          {/* Footer buttons */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={closeCreateModal}
              className="px-4 py-2 text-sm text-[#627D98] hover:text-[#334E68] hover:bg-[#F7FAFC] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm bg-[#0044BB] text-white rounded-lg hover:bg-[#003399] transition-colors font-medium"
            >
              Create Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
