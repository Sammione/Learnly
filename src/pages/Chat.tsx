import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Bot,
    User,
    Sparkles,
    BookOpen,
    BrainCircuit,
    Maximize2,
    Trash2,
    ChevronRight
} from 'lucide-react';
import { chatWithAI, getConceptExplanation } from '../services/ai';
import { useSearchParams } from 'react-router-dom';

const Chat = () => {
    const [searchParams] = useSearchParams();
    const mode = searchParams.get('mode');

    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<any[]>([
        {
            role: 'assistant',
            content: mode === 'explain'
                ? "I'm ready to explain any concept! What topic are you struggling with? (e.g. Photosynthesis, Supply & Demand, Nigerian Civil War)"
                : "Hi! I'm Learnly, your tutor. Ask me anything, or upload a note and I'll help you master it!"
        }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isLoading]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            if (mode === 'explain' && messages.length === 1) {
                // First message in explain mode - get detailed JSON explanation
                const result = await getConceptExplanation(input, "University");
                if (result) {
                    const aiMessage = {
                        role: 'assistant',
                        type: 'explanation',
                        content: result.explanation,
                        example: result.localizedExample,
                        takeaways: result.keyTakeaways
                    };
                    setMessages(prev => [...prev, aiMessage]);
                }
            } else {
                // Standard chat
                const response = await chatWithAI([...messages, userMessage]);
                setMessages(prev => [...prev, { role: 'assistant', content: response }]);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col glass-card border-none bg-navy-dark/30 shadow-2xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-[-50%] left-[-50%] w-full h-full bg-electric/5 rounded-full blur-[100px]"></div>

            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between relative z-10 bg-navy-dark/50 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-electric rounded-2xl flex items-center justify-center shadow-lg shadow-electric/20">
                        <Bot className="text-white" size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Learnly AI Tutor</h3>
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse"></span>
                            <span className="text-[10px] uppercase font-bold text-teal tracking-widest">Always Learning</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2.5 text-gray-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                        <Trash2 size={18} />
                    </button>
                    <button className="p-2.5 text-gray-500 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                        <Maximize2 size={18} />
                    </button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 relative z-10">
                <AnimatePresence>
                    {messages.map((msg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                        >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-teal/20 text-teal' : 'bg-electric/20 text-electric'
                                }`}>
                                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                            </div>

                            <div className={`max-w-[85%] space-y-4`}>
                                <div className={`p-4 rounded-2xl ${msg.role === 'user'
                                        ? 'bg-gradient-brand text-white'
                                        : 'bg-white/5 border border-white/10 text-gray-200'
                                    }`}>
                                    <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                </div>

                                {/* Detailed Explanation Layout */}
                                {msg.type === 'explanation' && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                                    >
                                        <div className="glass-card p-5 bg-teal/5 border-teal/20">
                                            <div className="flex items-center gap-2 text-teal font-bold mb-3 uppercase tracking-tighter text-xs">
                                                <BookOpen size={14} /> Localized Example
                                            </div>
                                            <p className="text-sm text-gray-300 italic">"{msg.example}"</p>
                                        </div>
                                        <div className="glass-card p-5 bg-electric/5 border-electric/20">
                                            <div className="flex items-center gap-2 text-electric font-bold mb-3 uppercase tracking-tighter text-xs">
                                                <BrainCircuit size={14} /> Key Takeaways
                                            </div>
                                            <ul className="space-y-2">
                                                {msg.takeaways.map((item: string, i: number) => (
                                                    <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                                                        <ChevronRight size={12} className="text-electric shrink-0 mt-0.5" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex gap-4"
                    >
                        <div className="w-8 h-8 rounded-lg bg-electric/20 text-electric flex items-center justify-center">
                            <Bot size={16} />
                        </div>
                        <div className="flex gap-1 items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        </div>
                    </motion.div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 bg-navy-dark/50 backdrop-blur-md border-t border-white/5 relative z-10">
                <div className="flex items-center gap-3 bg-navy-light border border-white/10 p-2 rounded-2xl focus-within:ring-2 focus-within:ring-electric/50 transition-all">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder={mode === 'explain' ? "Enter a topic to explain..." : "Ask your AI study assistant..."}
                        className="flex-1 bg-transparent px-4 py-2 border-none focus:outline-none text-white placeholder:text-gray-500"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${input.trim() ? 'bg-electric text-white shadow-lg shadow-electric/40 active:scale-90' : 'bg-white/5 text-gray-600'
                            }`}
                    >
                        <Send size={20} />
                    </button>
                </div>
                <p className="text-[10px] text-center text-gray-600 mt-4 font-medium uppercase tracking-[3px]">
                    Enhanced with <span className="text-electric">GPT-4o Mini</span>
                </p>
            </div>
        </div>
    );
};

export default Chat;
