
import React, { useState, useEffect } from 'react';
import { CopyIcon, CheckIcon } from './IconComponents';

interface OptimizedOutputProps {
    prompt: string;
    isLoading: boolean;
}

export const OptimizedOutput: React.FC<OptimizedOutputProps> = ({ prompt, isLoading }) => {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (copied) {
            const timer = setTimeout(() => setCopied(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [copied]);

    const handleCopy = () => {
        if (prompt) {
            navigator.clipboard.writeText(prompt);
            setCopied(true);
        }
    };

    const LoadingSkeleton = () => (
      <div className="space-y-4 animate-pulse">
        <div className="h-4 bg-slate-700 rounded w-3/4"></div>
        <div className="h-4 bg-slate-700 rounded"></div>
        <div className="h-4 bg-slate-700 rounded w-5/6"></div>
        <div className="h-4 bg-slate-700 rounded w-1/2"></div>
      </div>
    );

    return (
        <div className="relative flex flex-col h-full bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl shadow-lg p-4">
            <div className="flex-grow overflow-y-auto pr-2">
                {isLoading ? (
                    <LoadingSkeleton />
                ) : prompt ? (
                    <p className="text-slate-200 whitespace-pre-wrap text-lg leading-relaxed">{prompt}</p>
                ) : (
                    <div className="flex items-center justify-center h-full text-slate-500 text-center">
                        Your optimized prompt will appear here.
                    </div>
                )}
            </div>
            {prompt && !isLoading && (
                <div className="mt-4 pt-4 border-t border-slate-700">
                    <button
                        onClick={handleCopy}
                        className="w-full flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                        {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
                        {copied ? 'Copied!' : 'Copy to Clipboard'}
                    </button>
                </div>
            )}
        </div>
    );
};
