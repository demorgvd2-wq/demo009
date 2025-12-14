import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
    {
        role: "AI & ML Innovator",
        company: "Personal Projects",
        period: "2024 - Present",
        desc: "Developing AI-powered dashboards and decentralized systems like 'Anonymous Polls' and health tech solutions."
    },
    {
        role: "Full Stack Developer (MERN)",
        company: "Freelance / Open Source",
        period: "2023 - 2024",
        desc: "Building scalable web applications using MongoDB, Express, React, and Node.js. integrating blockchain tech."
    },
    {
        role: "Python & Scripting Enthusiast",
        company: "Early Development",
        period: "2021 - 2023",
        desc: "Created automation tools and desktop apps like 'GoatPad' using Python and Tkinter."
    }
];

const Experience = () => {
    return (
        <section id="experience" className="min-h-screen py-20 relative text-white">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Subtle background lines or grid could go here */}
            </div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-16 glow-text"
                >
                    EXPERIENCE LOG
                </motion.h2>

                <div className="relative border-l-2 border-neon-violet/30 ml-4 md:ml-10 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Dot on timeline */}
                            <div className="absolute left-[-9px] top-0 w-4 h-4 bg-black border-2 border-neon-cyan rounded-full shadow-[0_0_10px_#00f3ff]" />

                            <div className="bg-glass-bg border border-glass-border p-6 rounded-lg backdrop-blur-md hover:border-neon-violet/50 transition-colors duration-300">
                                <span className="text-neon-cyan font-mono text-sm tracking-widest">{exp.period}</span>
                                <h3 className="text-2xl font-orbitron text-white mt-1">{exp.role}</h3>
                                <p className="text-neon-magenta font-semibold mb-2">{exp.company}</p>
                                <p className="text-gray-400 leading-relaxed font-inter">{exp.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
