import React from 'react';
import type { Conversation } from '../types';
import { MessageSquareIcon } from './IconComponents';

interface HistorySidebarProps {
    conversations: Conversation[];
    activeConversationId: string | null;
    onSelectConversation: (id: string) => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({ conversations, activeConversationId, onSelectConversation }) => {
    return (
        <aside className="w-80 bg-slate-900/70 backdrop-blur-sm flex-shrink-0 flex flex-col">
            <div className="p-4">
                <h2 className="text-xl font-semibold text-slate-300">History</h2>
            </div>
            <div className="flex-grow overflow-y-auto pr-2">
                {conversations.length === 0 ? (
                     <div className="px-4 py-2 text-slate-500 text-sm">No chats yet.</div>
                ) : (
                    <nav className="space-y-1 p-2">
                        {conversations.map(conv => {
                            const title = conv.messages[0]?.content || 'New Chat';
                            const isActive = conv.id === activeConversationId;
                            return (
                                <button
                                    key={conv.id}
                                    onClick={() => onSelectConversation(conv.id)}
                                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left text-sm transition-colors ${
                                        isActive
                                            ? 'bg-indigo-600/50 text-white'
                                            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                                    }`}
                                >
                                    <MessageSquareIcon className="w-5 h-5 flex-shrink-0" />
                                    <span className="truncate flex-grow">{title}</span>
                                </button>
                            )
                        })}
                    </nav>
                )}
            </div>
        </aside>
    );
};
