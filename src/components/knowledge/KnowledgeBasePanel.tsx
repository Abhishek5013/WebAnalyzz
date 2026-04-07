import React, { useState } from 'react';
import { X, Plus, Trash2, ToggleLeft } from 'lucide-react';
import { useTicketStore } from '../../store/ticketStore';
import { ToggleSwitch } from '../common/ToggleSwitch';
import { Avatar } from '../common/Avatar';
import { ChevronLeft, ChevronDown } from 'lucide-react';

export const KnowledgeBasePanel: React.FC = () => {
  const { isKBPanelOpen, toggleKBPanel } = useTicketStore();
  const [inquiry, setInquiry] = useState('This is populated automatically with ticket inquiry');
  const [response, setResponse] = useState('');
  const [saveTo, setSaveTo] = useState('');
  const [expiration, setExpiration] = useState('');
  const [autocomplete, setAutocomplete] = useState(true);

  return (
    <div
      className={`fixed right-0 top-0 h-full w-[340px] bg-white border-l border-[#DDE6ED] shadow-2xl z-30 flex flex-col transform transition-transform duration-300 ease-in-out ${
        isKBPanelOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#DDE6ED] bg-white">
        <button
          onClick={toggleKBPanel}
          className="flex items-center gap-1 text-sm text-[#0044BB] hover:text-[#003399] transition-colors font-medium"
        >
          <ChevronLeft size={16} />
          Back
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-[#EBF8FF] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0044BB" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h2 className="text-sm font-semibold text-[#102A43]">Create New Knowledge</h2>
        </div>

        {/* New Inquiry */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-[#627D98] uppercase tracking-wider">
              New Inquiry <span className="text-[#E53E3E]">*</span>
            </label>
            <button className="w-5 h-5 rounded-full bg-[#EBF8FF] text-[#0044BB] flex items-center justify-center hover:bg-[#0044BB] hover:text-white transition-all">
              <Plus size={11} />
            </button>
          </div>
          <div className="border border-[#DDE6ED] rounded-lg overflow-hidden">
            <textarea
              value={inquiry}
              onChange={(e) => setInquiry(e.target.value)}
              rows={3}
              className="w-full px-3 py-2.5 text-sm text-[#334E68] focus:outline-none resize-none bg-[#FAFBFC] border-b border-[#DDE6ED]"
              placeholder="Inquiry text..."
            />
            <div className="flex items-center justify-between px-3 py-2 bg-[#FAFBFC]">
              <Avatar initials="AH" size="xs" />
              <div className="flex gap-1">
                <button className="p-1 text-[#9FB3C8] hover:text-[#627D98]">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                </button>
                <button className="p-1 text-[#9FB3C8] hover:text-[#E53E3E]">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* New Response */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-[#627D98] uppercase tracking-wider">
              New Response <span className="text-[#E53E3E]">*</span>
            </label>
          </div>
          <div className="border border-[#DDE6ED] rounded-lg overflow-hidden">
            <textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              rows={3}
              className="w-full px-3 py-2.5 text-sm text-[#334E68] focus:outline-none resize-none bg-[#FAFBFC] border-b border-[#DDE6ED]"
              placeholder="Add a response..."
            />
            <div className="flex items-center justify-between px-3 py-2 bg-[#FAFBFC]">
              <Avatar initials="AH" size="xs" />
              <div className="flex gap-1">
                <button className="p-1 text-[#9FB3C8] hover:text-[#627D98]">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                </button>
                <button className="p-1 text-[#9FB3C8] hover:text-[#E53E3E]">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-[#9FB3C8] mt-1.5 italic">
            Tip: Capacity works best with answers that are short and specific.
          </p>
        </div>

        {/* Save To */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1.5">
            Save To <span className="text-[#E53E3E]">*</span>
          </label>
          <div className="relative">
            <select
              value={saveTo}
              onChange={(e) => setSaveTo(e.target.value)}
              className="w-full appearance-none px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0044BB] text-[#9FB3C8] bg-white pr-7"
            >
              <option value="">Choose a dialogue...</option>
              <option value="general">General FAQs</option>
              <option value="technical">Technical Support</option>
              <option value="billing">Billing</option>
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-2.5 text-[#9FB3C8] pointer-events-none" />
          </div>
        </div>

        {/* Expiration */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-[#627D98] uppercase tracking-wider mb-1.5">
            Expiration
          </label>
          <div className="flex items-center gap-2 px-3 py-2 border border-[#DDE6ED] rounded-lg bg-white">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9FB3C8" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <input
              type="date"
              value={expiration}
              onChange={(e) => setExpiration(e.target.value)}
              className="flex-1 text-sm text-[#334E68] bg-transparent focus:outline-none"
            />
            <ChevronDown size={10} className="text-[#9FB3C8]" />
          </div>
        </div>

        {/* Autocomplete */}
        <div className="flex items-center justify-between mb-4">
          <label className="text-xs font-semibold text-[#627D98] uppercase tracking-wider">
            Autocomplete
          </label>
          <div className="flex items-center gap-2">
            <ToggleSwitch checked={autocomplete} onChange={setAutocomplete} size="sm" />
            <span className="text-xs font-medium text-[#38A169]">
              {autocomplete ? 'On' : 'Off'}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-[#DDE6ED] bg-[#FAFBFC] flex gap-2">
        <button className="flex-1 py-2 text-sm font-medium text-white bg-[#0044BB] rounded-lg hover:bg-[#003399] transition-colors">
          Save to KB
        </button>
        <button className="flex-1 py-2 text-sm font-medium text-[#0044BB] border border-[#0044BB] rounded-lg hover:bg-[#EBF8FF] transition-colors">
          Save Local Draft
        </button>
      </div>
    </div>
  );
};
