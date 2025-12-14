import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "AI Health Dashboard",
        desc: "Personal health dashboard integrating data with AI predictions for actionable health insights.",
        tags: ["AI", "React", "Data"],
        link: "#",
        color: "from-green-400 to-cyan-500"
    },
    {
        title: "Anonymous Polls",
        desc: "Decentralized polling platform ensuring unbiased community engagement and voting integrity.",
        tags: ["Blockchain", "Web3", "React"],
        link: "#",
        color: "from-purple-500 to-pink-500"
    },
    {
        title: "GoatPad",
        desc: "A customizable, lightweight text editor built with Python's Tkinter for efficient coding.",
        tags: ["Python", "Tkinter", "Desktop"],
        link: "#",
        color: "from-yellow-400 to-orange-500"
    },
    {
        title: "AI Text Summarizer",
        desc: "Advanced NLP tool that condenses long texts into concise, meaningful summaries.",
        tags: ["NLP", "Python", "AI"],
        link: "#",
        color: "from-blue-400 to-indigo-500"
    }
];

const ProjectCard = ({ project, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 overflow-hidden hover:border-white/30 transition-all hover:-translate-y-2"
    >
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

        <div className="relative z-10">
            <h3 className="text-2xl font-orbitron font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                {project.title}
            </h3>
            <p className="text-gray-400 font-inter text-sm mb-6 leading-relaxed">
                {project.desc}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-neon-cyan">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex gap-4">
                <a href={project.link} className="p-2 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors">
                    <Github size={20} />
                </a>
                <a href={project.link} className="p-2 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors">
                    <ExternalLink size={20} />
                </a>
            </div>
        </div>
    </motion.div>
);

const Projects = () => {
    return (
        <section id="projects" className="relative w-full min-h-screen bg-cosmic-bg flex flex-col items-center justify-center py-24 px-6">
            <div className="text-center mb-16 relative">
                <h2 className="text-5xl md:text-7xl font-orbitron font-bold text-white mb-4 tracking-tighter">
                    INNO<span className="text-neon-cyan">VATIONS</span>
                </h2>
                <p className="text-gray-400 font-inter max-w-xl mx-auto">
                    A collection of intelligent systems and automated solutions.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full">
                {projects.map((p, i) => (
                    <ProjectCard key={i} project={p} index={i} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
