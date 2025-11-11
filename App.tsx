
import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import ChatView from './components/ChatView';
import { HistorySidebar } from './components/HistorySidebar';
import { ai, SYSTEM_INSTRUCTION } from './services/geminiService';
import type { Message, Conversation } from './types';
import type { Chat } from '@google/genai';
import { WandIcon } from './components/IconComponents';

const App: React.FC = () => {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    const [chat, setChat] = useState<Chat | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Load conversations from localStorage on initial render
    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem('prompt-optimizer-history');
            if (savedHistory) {
                const parsedHistory = JSON.parse(savedHistory);
                setConversations(parsedHistory);
                if (parsedHistory.length > 0) {
                     // setActiveConversationId(parsedHistory[0].id);
                }
            }
        } catch (err) {
            console.error("Failed to load conversation history:", err);
            setError("Could not load your conversation history.");
        }
    }, []);

    // Save conversations to localStorage whenever they change
    useEffect(() => {
        if (conversations.length > 0) {
            try {
                localStorage.setItem('prompt-optimizer-history', JSON.stringify(conversations));
            } catch (err) {
                 console.error("Failed to save conversation history:", err);
                 setError("Could not save your conversation history.");
            }
        }
    }, [conversations]);
    
    // Effect to initialize or update the Chat instance when active conversation changes
    useEffect(() => {
        if (!activeConversationId) {
            setChat(null);
            return;
        }

        const activeConversation = conversations.find(c => c.id === activeConversationId);
        if (!activeConversation) return;

        try {
            const history = activeConversation.messages.map(msg => ({
                role: msg.role,
                parts: [{ text: msg.content }],
            }));
            
            // Remove the last message if it's from the model, as it's the one we'd be "replying" to.
            // The API expects the history to end with a user message.
            if (history.length > 0 && history[history.length - 1].role === 'model') {
                history.pop();
            }

            const newChat = ai.chats.create({
                model: 'gemini-2.5-pro',
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                    temperature: 0.7,
                },
                // Pass the existing messages as history
                history,
            });
            setChat(newChat);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to create chat session.';
            setError(`Error initializing chat: ${errorMessage}`);
            console.error(err);
        }

    }, [activeConversationId, conversations]);

    const handleNewChat = useCallback(() => {
        const newConversation: Conversation = {
            id: `chat-${Date.now()}`,
            messages: [],
        };
        setConversations(prev => [newConversation, ...prev]);
        setActiveConversationId(newConversation.id);
        setError(null);
        setIsLoading(false);
    }, []);

    const handleSelectConversation = (id: string) => {
        setActiveConversationId(id);
        setIsLoading(false);
        setError(null);
    };

    const handleSendMessage = useCallback(async (userMessage: string) => {
        if (!userMessage.trim()) return;

        let currentConvId = activeConversationId;

        // If there's no active chat, start a new one
        if (!currentConvId) {
            const newConversation: Conversation = {
                id: `chat-${Date.now()}`,
                messages: [],
            };
            setConversations(prev => [newConversation, ...prev]);
            setActiveConversationId(newConversation.id);
            currentConvId = newConversation.id;
        }

        const userMessageObject: Message = { role: 'user', content: userMessage };
        
        // Update the conversations state with the new user message
        setConversations(prev =>
            prev.map(c =>
                c.id === currentConvId
                    ? { ...c, messages: [...c.messages, userMessageObject] }
                    : c
            )
        );

        setIsLoading(true);
        setError(null);
        
        try {
             // Use a local chat instance for the request to ensure it's up to date
            const activeConversation = conversations.find(c => c.id === currentConvId);
            const history = (activeConversation?.messages ?? []).map(msg => ({
                role: msg.role,
                parts: [{ text: msg.content }],
            }));

            const chatInstance = chat || ai.chats.create({
                 model: 'gemini-2.5-pro',
                 config: { systemInstruction: SYSTEM_INSTRUCTION, temperature: 0.7 },
                 history: history,
            });

            const response = await chatInstance.sendMessage({ message: userMessage });
            const modelResponse = response.text.trim();
            const modelMessageObject: Message = { role: 'model', content: modelResponse };

            // Update state with the model's response
            setConversations(prev =>
                prev.map(c =>
                    c.id === currentConvId
                        ? { ...c, messages: [...c.messages, modelMessageObject] }
                        : c
                )
            );
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Failed to get response from Gemini. ${errorMessage}`);
            console.error(err);
            const errorMsgObject: Message = { role: 'model', content: `Sorry, I encountered an error: ${errorMessage}` };
             setConversations(prev =>
                prev.map(c =>
                    c.id === currentConvId
                        ? { ...c, messages: [...c.messages, errorMsgObject] }
                        : c
                )
            );
        } finally {
            setIsLoading(false);
        }
    }, [activeConversationId, chat, conversations]);
    
    const activeMessages = useMemo(() => {
        return conversations.find(c => c.id === activeConversationId)?.messages || [];
    }, [conversations, activeConversationId]);

    return (
        <div className="h-screen w-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
            <Header onNewChat={handleNewChat} />
            <div className="flex-grow flex overflow-hidden">
                <HistorySidebar 
                    conversations={conversations}
                    activeConversationId={activeConversationId}
                    onSelectConversation={handleSelectConversation}
                />
                <main className="flex-grow flex flex-col overflow-hidden border-l border-slate-700/50">
                     {activeConversationId ? (
                         <>
                            <ChatView messages={activeMessages} isLoading={isLoading} />
                            {error && (
                                <div className="p-4 bg-red-900/50 text-red-300 text-center text-sm flex-shrink-0">
                                    <strong>Error:</strong> {error}
                                </div>
                            )}
                         </>
                     ) : (
                        <div className="flex-grow flex flex-col items-center justify-center text-slate-500">
                           <WandIcon className="w-16 h-16 mb-4" />
                           <h2 className="text-2xl font-bold">Prompt Optimizer Pro</h2>
                           <p>Start a new chat to begin optimizing your prompts.</p>
                       </div>
                     )}
                     <PromptInput onSubmit={handleSendMessage} isLoading={isLoading} />
                </main>
            </div>
        </div>
    );
};

export default App;