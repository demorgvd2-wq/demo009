import React, { useMemo, useRef, Suspense, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

const SkillOrb = ({ position, label, color = "#00f3ff", scale = 1, projects = [] }) => {
    const [hovered, setHover] = useState(false);
    const [active, setActive] = useState(false);

    return (
        <Float speed={2} rotationIntensity={2} floatIntensity={2}>
            <group
                position={position}
                scale={active ? [scale * 1.5, scale * 1.5, scale * 1.5] : [scale, scale, scale]}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
                onClick={() => setActive(!active)}
            >
                {/* Core Sphere */}
                <mesh>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshPhysicalMaterial
                        color={active ? "#ff00ff" : color}
                        roughness={0}
                        metalness={0.8}
                        transmission={0.5}
                        thickness={1}
                        emissive={active ? "#ff00ff" : color}
                        emissiveIntensity={hovered ? 0.8 : 0.2}
                    />
                </mesh>

                {/* Orbiting Ring */}
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.7, 0.75, 64]} />
                    <meshBasicMaterial color={active ? "#ff00ff" : color} transparent opacity={0.5} side={THREE.DoubleSide} />
                </mesh>

                {/* Text Label */}
                <Suspense fallback={null}>
                    <Text
                        position={[0, 0.9, 0]}
                        fontSize={0.3}
                        color="white"
                        anchorX="center"
                        anchorY="middle"
                        outlineWidth={0.02}
                        outlineColor="#000"
                    >
                        {label}
                    </Text>
                </Suspense>

                {/* Project Tooltip */}
                {active && (
                    <Html position={[0, -1.4, 0]} center>
                        <div className="min-w-[160px] bg-black/90 backdrop-blur-xl border border-neon-violet/50 p-4 rounded-xl shadow-[0_0_30px_rgba(176,38,255,0.3)] text-center z-50 select-none">
                            <h3 className="text-lg font-orbitron font-bold text-white mb-1 tracking-wider drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">{label}</h3>
                            {projects.length > 0 && (
                                <>
                                    <div className="h-px w-full bg-gradient-to-r from-transparent via-neon-cyan to-transparent my-2" />
                                    <p className="text-[10px] text-neon-cyan font-mono mb-1 uppercase tracking-widest">Applied In</p>
                                    <ul className="text-xs text-gray-300 space-y-1 font-light">
                                        {projects.map((p, i) => (
                                            <li key={i}>{p}</li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </div>
                    </Html>
                )}
            </group>
        </Float>
    );
};

const SkillsGalaxy = () => {
    const skills = [
        { name: "MERN", pos: [0, 0, 0], color: "#00f3ff", scale: 1.5, projects: ["AI Health Dash", "Anon Polls"] },
        { name: "Python", pos: [-3, 1, 0], color: "#FFE873", scale: 1.2, projects: ["GoatPad", "Text Summarizer"] },
        { name: "AI/ML", pos: [3, 1, 1], color: "#ff00ff", scale: 1.3, projects: ["AI Health Dash", "Summarizer"] },
        { name: "React", pos: [-2, -2, 2], color: "#61dafb", scale: 1.1, projects: ["Health Dash", "Anon Polls"] },
        { name: "Flask", pos: [2, -2, -1], color: "#ffffff", scale: 1, projects: ["Backend Services"] },
        { name: "Pandas", pos: [-4, 0, -2], color: "#150458", scale: 1, projects: ["Data Analysis"] },
        { name: "SQL", pos: [3, -1, 3], color: "#e10098", scale: 0.9, projects: ["Health DB"] },
        { name: "MongoDB", pos: [1, 3, -1], color: "#4DB33D", scale: 1.1, projects: ["MERN Apps"] },
        { name: "C", pos: [-2, 3, -3], color: "#A8B9CC", scale: 0.9, projects: ["System Prg"] },
        { name: "JavaScript", pos: [4, 0, -2], color: "#F7DF1E", scale: 1.2, projects: ["All Web Apps"] },
        { name: "Express", pos: [-1, -3, 1], color: "#ffffff", scale: 1, projects: ["API Servers"] },
        { name: "R-Native", pos: [2, 3, 0], color: "#61dafb", scale: 1.1, projects: ["Mobile Apps"] },
        { name: "GitHub", pos: [-5, -1, 0], color: "#ffffff", scale: 1, projects: ["Source Control"] },
        { name: "Vite", pos: [5, -2, 1], color: "#646CFF", scale: 1, projects: ["Frontend Build"] },
    ];

    return (
        <group>
            {skills.map((skill, i) => (
                <SkillOrb key={i} {...skill} position={new THREE.Vector3(...skill.pos)} />
            ))}
            <OrbitControls enableZoom={false} autoRotate={false} />
        </group>
    );
};

const Skills = () => {
    return (
        <section id="skills" className="h-screen w-full relative bg-cosmic-bg overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                    <ambientLight intensity={0.2} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} color="#fff" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#b026ff" />
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    <Suspense fallback={null}>
                        <SkillsGalaxy />
                    </Suspense>
                </Canvas>
            </div>

            <div className="absolute top-20 left-10 pointer-events-none z-10">
                <h2 className="text-6xl md:text-8xl font-orbitron font-bold text-white/10 select-none">
                    MASTERY
                </h2>
            </div>

            <div className="absolute bottom-20 right-10 max-w-sm text-right z-10 pointer-events-none">
                <h3 className="text-2xl font-orbitron text-white mb-2">Technological Arsenal</h3>
                <p className="text-gray-400 font-inter text-sm">
                    A curated selection of high-performance tools used to architect next-generation digital experiences.
                </p>
            </div>
        </section>
    );
};

export default Skills;
