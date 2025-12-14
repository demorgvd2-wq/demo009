import React from 'react';
import { Send, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="min-h-screen w-full flex items-center justify-center py-20 relative">
            <div className="max-w-xl w-full mx-6 bg-glass-bg border border-glass-border backdrop-blur-2xl p-8 md:p-12 rounded-2xl relative shadow-[0_0_60px_rgba(176,38,255,0.15)]">

                {/* Decorative corner accents */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-neon-cyan/50 rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-neon-violet/50 rounded-br-2xl" />

                <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-center text-white mb-2">
                    INITIATE UPLINK
                </h2>
                <p className="text-gray-400 text-center font-inter mb-8">
                    Send a transmission across the void.
                </p>

                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-mono text-neon-cyan">IDENTITY</label>
                        <input
                            type="text"
                            className="w-full bg-black/40 border border-glass-border rounded p-3 text-white focus:border-neon-violet focus:outline-none transition-all focus:shadow-[0_0_15px_rgba(176,38,255,0.3)]"
                            placeholder="Enter your name"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-mono text-neon-cyan">FREQUENCY (EMAIL)</label>
                        <input
                            type="email"
                            className="w-full bg-black/40 border border-glass-border rounded p-3 text-white focus:border-neon-violet focus:outline-none transition-all focus:shadow-[0_0_15px_rgba(176,38,255,0.3)]"
                            placeholder="name@example.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-mono text-neon-cyan">DATA PACKET</label>
                        <textarea
                            rows={4}
                            className="w-full bg-black/40 border border-glass-border rounded p-3 text-white focus:border-neon-violet focus:outline-none transition-all focus:shadow-[0_0_15px_rgba(176,38,255,0.3)]"
                            placeholder="Your message here..."
                        />
                    </div>

                    <button className="w-full py-4 bg-gradient-to-r from-neon-violet to-neon-cyan text-black font-bold font-orbitron hover:opacity-90 transition-opacity rounded flex items-center justify-center gap-2 mt-4">
                        TRANSMIT <Send size={18} />
                    </button>
                </form>

                <div className="mt-12 flex justify-center gap-8">
                    <a href="https://github.com/rugvedkadu06" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all transform hover:scale-110">
                        <Github size={24} />
                    </a>
                    <a href="https://linkedin.com/in/kadurugved" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0077b5] hover:drop-shadow-[0_0_10px_rgba(0,119,181,0.8)] transition-all transform hover:scale-110">
                        <Linkedin size={24} />
                    </a>
                    <a href="mailto:rugveddevmain@gmail.com" className="text-gray-400 hover:text-neon-magenta hover:drop-shadow-[0_0_10px_rgba(255,0,255,0.8)] transition-all transform hover:scale-110">
                        <Send size={24} />
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Contact;
