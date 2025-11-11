import React from 'react';
import { PlusIcon } from './IconComponents';

interface HeaderProps {
    onNewChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNewChat }) => {
    return (
        <header className="text-center p-4 border-b border-slate-700/50 flex items-center justify-between flex-shrink-0">
             <div className="w-32"></div> {/* Spacer */}
             <div className="flex flex-col items-center">
                <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 py-1">
                    Prompt Optimizer Pro
                </h1>
                <p className="hidden sm:block mt-1 text-md text-slate-400">
                    Refine your ideas through a conversation with a prompt engineering expert.
                </p>
            </div>
            <button 
                onClick={onNewChat}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2 px-4 rounded-lg transition-colors border border-slate-700"
            >
                <PlusIcon className="w-5 h-5" />
                <span className="hidden md:inline">New Chat</span>
            </button>
        </header>
    );
};
