import React, { useState } from 'react';
import { SendIcon } from './IconComponents';

interface PromptInputProps {
    onSubmit: (message: string) => void;
    isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onSubmit, isLoading }) => {
    const [value, setValue] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim() && !isLoading) {
            onSubmit(value.trim());
            setValue('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e as unknown as React.FormEvent);
        }
    };

    return (
        <div className="p-4 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700 flex-shrink-0">
            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex items-end gap-3">
                 <div className="flex-grow relative">
                    <textarea
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Start by describing your goal or pasting a draft prompt..."
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 text-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 p-3 pr-4"
                        rows={1}
                        disabled={isLoading}
                        style={{ maxHeight: '200px' }}
                        onInput={(e) => {
                            const target = e.target as HTMLTextAreaElement;
                            target.style.height = 'auto';
                            target.style.height = `${target.scrollHeight}px`;
                        }}
                    />
                </div>
                <button
                    type="submit"
                    disabled={isLoading || !value.trim()}
                    className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-lg flex items-center justify-center shadow-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all"
                    aria-label="Send Message"
                >
                   {isLoading ? (
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    ) : (
                        <SendIcon className="w-6 h-6" />
                    )}
                </button>
            </form>
        </div>
    );
};
