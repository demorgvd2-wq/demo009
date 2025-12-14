import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Mic, Terminal, Activity, Wifi } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIControlRoom = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'ai', text: "SYSTEM ONLINE. Awaiting command input for portfolio navigation." }
    ]);
    const [input, setInput] = useState('');
    const scrollRef = useRef(null);
    const [listening, setListening] = useState(false);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const [isTyping, setIsTyping] = useState(false);
    const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${API_KEY}`,
                    "HTTP-Referer": "http://localhost:5173", // Optional
                    "X-Title": "Cosmic Portfolio", // Optional
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "model": "mistralai/mistral-7b-instruct:free",
                    "messages": [
                        { "role": "system", "content": "You are a sophisticated AI assistant embedded in a futuristic portfolio website. You are helpful, concise, and speak in a slightly sci-fi technical tone. The portfolio belongs to Rugved Kadu, a MERN Stack, AI, and Machine Learning enthusiast." },
                        ...messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text })),
                        { "role": "user", "content": input }
                    ]
                })
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const data = await response.json();
            const aiText = data.choices[0]?.message?.content || "System Malfunction. Data Corrupted.";

            const aiMsg = { id: Date.now() + 1, sender: 'ai', text: aiText };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error(error);
            const errorMsg = { id: Date.now() + 1, sender: 'ai', text: "CONNECTION INTERRUPTED. UPLINK FAILED." };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <section id="ai-playground" className="min-h-screen w-full flex flex-col items-center justify-center relative py-20 bg-black">
            {/* HUD Overlay */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-10 left-10 p-4 border border-white/10 rounded backdrop-blur-md">
                    <span className="text-neon-cyan font-mono text-xs animate-pulse">STATUS: ACTIVE</span>
                </div>
                <div className="absolute top-10 right-10 p-4 border border-white/10 rounded backdrop-blur-md flex gap-4">
                    <Activity size={16} className="text-green-500" />
                    <Wifi size={16} className="text-white" />
                </div>
            </div>

            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-2 tracking-widest z-10"
            >
                CONTROL <span className="text-neon-cyan">ROOM</span>
            </motion.h2>

            <div className="w-full max-w-5xl h-[70vh] relative z-10 mt-8 rounded-xl overflow-hidden shadow-[0_0_100px_rgba(0,243,255,0.1)] border border-white/10 bg-black/80 backdrop-blur-3xl flex">
                {/* Sidebar */}
                <div className="w-64 border-r border-white/5 bg-black/50 hidden md:flex flex-col p-6 gap-6">
                    <div className="flex items-center gap-2 text-neon-cyan/80 mb-4">
                        <Terminal size={18} />
                        <span className="font-mono text-sm">TERMINAL</span>
                    </div>
                    <div className="font-mono text-xs text-gray-500 space-y-2">
                        <p>&gt; connecting to neural net...</p>
                        <p>&gt; bandwidth: 1024 Tbps</p>
                        <p>&gt; latency: 0.001ms</p>
                        <p>&gt; encryption: QUANTUM-256</p>
                    </div>
                    <div className="mt-auto h-32 border border-white/10 p-2 rounded bg-black">
                        {/* Mini visualization area */}
                        <div className="w-full h-full bg-[linear-gradient(transparent_95%,_#00f3ff_100%)] bg-[length:100%_4px] animate-scan" />
                    </div>
                </div>

                {/* Main Interface */}
                <div className="flex-1 flex flex-col bg-transparent relative">
                    {/* Glass Reflection */}
                    <div className="absolute top-0 right-0 w-full h-32 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                    <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-6">
                        <AnimatePresence>
                            {messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[70%] p-4 rounded-2xl backdrop-blur-md border ${msg.sender === 'user'
                                        ? 'bg-ios-blue/20 border-ios-blue/30 text-white rounded-br-none'
                                        : 'bg-white/5 border-white/10 text-gray-200 rounded-bl-none shadow-[0_0_20px_rgba(0,0,0,0.5)]'
                                        }`}>
                                        <div className="flex items-center gap-2 mb-2 opacity-50 text-xs font-mono uppercase">
                                            {msg.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                                            {msg.sender === 'user' ? 'OPERATOR' : 'SYSTEM AI'}
                                        </div>
                                        <p className="leading-relaxed">{msg.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Input Field */}
                    <form onSubmit={handleSend} className="p-4 bg-white/5 border-t border-white/10 flex items-center gap-4">
                        <button type="button" onClick={() => setListening(!listening)} className={`p-3 rounded-full transition-all ${listening ? 'bg-red-500/20 text-red-500 animate-pulse' : 'hover:bg-white/10 text-gray-400'}`}>
                            <Mic size={20} />
                        </button>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type a command..."
                            className="flex-1 bg-transparent border-none outline-none text-white font-mono placeholder:text-gray-600"
                            autoFocus
                        />
                        <button type="submit" disabled={!input} className="p-2 text-neon-cyan disabled:opacity-30 hover:scale-110 transition-transform">
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default AIControlRoom;
