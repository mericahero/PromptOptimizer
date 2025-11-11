export interface Message {
    role: 'user' | 'model';
    content: string;
}

export interface Conversation {
    id: string;
    messages: Message[];
}

// Kept for potential future use or to avoid breaking other unused components.
export interface OptimizationHistory {
    id: string;
    original: string;
    optimized: string;
}
