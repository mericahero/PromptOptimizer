import React, { useEffect, useRef } from 'react';
import type { Message } from '../types';
import { UserIcon, WandIcon } from './IconComponents';

interface ChatViewProps {
    messages: Message[];
    isLoading: boolean;
}

const ChatView: React.FC<ChatViewProps> = ({ messages, isLoading }) => {
    const endOfMessagesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const renderMessageContent = (content: string) => {
        const parts = content.split(/(```[\s\S]*?```)/g);
        return parts.map((part, index) => {
            if (part.startsWith('```') && part.endsWith('```')) {
                const code = part.slice(3, -3).trim();
                return (
                    <pre key={index} className="bg-slate-900/70 rounded-lg p-4 my-2 overflow-x-auto">
                        <code className="text-sm text-cyan-300 font-mono">{code}</code>
                    </pre>
                );
            }
            return <p key={index} className="whitespace-pre-wrap leading-relaxed">{part}</p>;
        });
    };

    return (
        <div className="flex-grow overflow-y-auto p-4 space-y-6">
            {messages.map((message, index) => (
                <div key={index} className={`flex items-start gap-4 max-w-4xl mx-auto ${message.role === 'user' ? 'justify-end' : ''}`}>
                    {message.role === 'model' && (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                            <WandIcon className="w-6 h-6 text-white" />
                        </div>
                    )}
                    <div className={`rounded-xl p-4 max-w-[80%] ${message.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-300 rounded-bl-none'}`}>
                        {renderMessageContent(message.content)}
                    </div>
                     {message.role === 'user' && (
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0">
                            <UserIcon className="w-6 h-6 text-slate-300" />
                        </div>
                    )}
                </div>
            ))}

            {isLoading && (
                <div className="flex items-start gap-4 max-w-4xl mx-auto">
                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                        <WandIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="rounded-xl p-4 bg-slate-800 text-slate-400 rounded-bl-none">
                        <div className="flex items-center gap-2">
                            <span className="animate-pulse">●</span>
                            <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>●</span>
                            <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>●</span>
                        </div>
                    </div>
                </div>
            )}
            <div ref={endOfMessagesRef} />
        </div>
    );
};

export default ChatView;
