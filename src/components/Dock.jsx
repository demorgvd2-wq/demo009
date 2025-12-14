import React from "react";
import { motion } from "framer-motion";
import { Home, User, Lightbulb, Briefcase, Cpu, Layers, Mail } from "lucide-react";

const icons = [
    { id: "hero", icon: Home, label: "Home" },
    { id: "about", icon: User, label: "About" },
    { id: "skills", icon: Lightbulb, label: "Skills" },
    { id: "projects", icon: Layers, label: "Projects" },
    { id: "ai-playground", icon: Cpu, label: "AI Core" },
    { id: "experience", icon: Briefcase, label: "History" },
    { id: "contact", icon: Mail, label: "Contact" },
];

const Dock = () => {
    return (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
            <motion.div
                className="flex items-end gap-4 px-6 py-4 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl"
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
                {icons.map(({ id, icon: Icon, label }) => (
                    <motion.a
                        key={id}
                        href={`#${id}`}
                        className="relative group p-3 bg-black/20 rounded-xl hover:bg-white/20 transition-colors"
                        whileHover={{ scale: 1.2, y: -10 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Icon size={24} className="text-white group-hover:text-neon-cyan transition-colors" />

                        {/* Tooltip */}
                        <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-xs px-2 py-1 rounded pointer-events-none whitespace-nowrap backdrop-blur-md">
                            {label}
                        </span>
                    </motion.a>
                ))}
            </motion.div>
        </div>
    );
};

export default Dock;
