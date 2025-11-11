
import React from 'react';
import type { OptimizationHistory } from '../types';

interface HistoryListProps {
    history: OptimizationHistory[];
    onSelect: (item: OptimizationHistory) => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect }) => {
    if (history.length === 0) {
        return null;
    }

    return (
        <div className="mt-12">
            <h2 className="text-2xl font-bold text-center mb-6 text-slate-300">Optimization History</h2>
            <div className="space-y-4 max-w-4xl mx-auto">
                {history.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onSelect(item)}
                        className="w-full text-left p-4 bg-slate-800/60 border border-slate-700 rounded-lg hover:bg-slate-700/80 hover:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200"
                    >
                        <p className="text-sm font-semibold text-indigo-400 mb-1">Original</p>
                        <p className="text-slate-300 truncate">{item.original}</p>
                        <p className="text-sm font-semibold text-cyan-400 mt-3 mb-1">Optimized</p>
                        <p className="text-slate-400 truncate">{item.optimized}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};
