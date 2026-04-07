import React, { useState } from 'react';
import {
  Bold, Italic, Underline, Image, Paperclip, Link,
  List, MessageSquare, RotateCcw, BookOpen, X
} from 'lucide-react';

interface TicketComposerProps {
  onSend?: (message: string) => void;
  onAddToKB?: () => void;
}

export const TicketComposer: React.FC<TicketComposerProps> = ({ onSend, onAddToKB }) => {
  const [activeTab, setActiveTab] = useState<'public' | 'private'>('public');
  const [toEmail, setToEmail] = useState('Allison Westervelt <awestervelt@email.com>');
  const [message, setMessage] = useState('');

  const TOOLBAR_BUTTONS = [
    { icon: Bold, label: 'Bold' },
    { icon: Italic, label: 'Italic' },
    { icon: Underline, label: 'Underline' },
    { icon: Image, label: 'Image' },
    { icon: Paperclip, label: 'Attachment' },
    { icon: Link, label: 'Link' },
    { icon: List, label: 'List' },
    { icon: MessageSquare, label: 'Quote' },
    { icon: RotateCcw, label: 'Undo' },
  ];

  return (
    <div className="border-t border-[#DDE6ED] bg-white">
      {/* Tabs */}
      <div className="flex items-center border-b border-[#DDE6ED] px-4">
        <button
          onClick={() => setActiveTab('public')}
          className={`py-2.5 px-1 text-sm font-medium mr-4 border-b-2 transition-colors ${
            activeTab === 'public'
              ? 'border-[#0044BB] text-[#0044BB]'
              : 'border-transparent text-[#627D98] hover:text-[#334E68]'
          }`}
        >
          Public Reply
        </button>
        <button
          onClick={() => setActiveTab('private')}
          className={`py-2.5 px-1 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'private'
              ? 'border-[#0044BB] text-[#0044BB]'
              : 'border-transparent text-[#627D98] hover:text-[#334E68]'
          }`}
        >
          Private Comment
        </button>
      </div>

      {/* To: field */}
      <div className="flex items-center px-4 py-2 border-b border-[#DDE6ED] bg-[#FAFBFC]">
        <span className="text-xs text-[#9FB3C8] mr-2 shrink-0">To:</span>
        <div className="flex items-center gap-1 flex-1 min-w-0">
          <div className="flex items-center gap-1 bg-[#EBF8FF] text-[#0044BB] text-xs px-2 py-0.5 rounded-full">
            <span className="truncate max-w-[200px]">{toEmail}</span>
            <button onClick={() => setToEmail('')} className="hover:text-[#003399]">
              <X size={10} />
            </button>
          </div>
        </div>
        <span className="text-xs text-[#9FB3C8] shrink-0 ml-2">Cc</span>
      </div>

      {/* Text area */}
      <div className="px-4 py-3">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Add a reply..."
          rows={4}
          className="w-full text-sm text-[#334E68] placeholder-[#A0AEC0] resize-none focus:outline-none bg-transparent leading-relaxed"
        />
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-[#DDE6ED]">
        <div className="flex items-center gap-0.5">
          {TOOLBAR_BUTTONS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              title={label}
              className="p-1.5 rounded text-[#9FB3C8] hover:text-[#334E68] hover:bg-[#F7FAFC] transition-colors"
            >
              <Icon size={14} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onAddToKB}
            className="flex items-center gap-1 text-xs text-[#627D98] hover:text-[#334E68] transition-colors"
          >
            <BookOpen size={12} />
            Add to KB
          </button>
          <button
            onClick={() => onSend?.(message)}
            disabled={!message.trim()}
            className="px-3 py-1.5 text-xs bg-[#0044BB] text-white rounded-md hover:bg-[#003399] disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-medium"
          >
            Send Reply
          </button>
        </div>
      </div>
    </div>
  );
};
