import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Icosahedron, MeshTransmissionMaterial, Float } from '@react-three/drei';
import { motion } from 'framer-motion';

const Artifact = () => {
    const meshRef = useRef();
    useFrame((state, delta) => {
        meshRef.current.rotation.x += delta * 0.2;
        meshRef.current.rotation.y += delta * 0.2;
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Icosahedron ref={meshRef} args={[2, 0]}>
                <MeshTransmissionMaterial
                    backside
                    backsideThickness={1}
                    thickness={0.5}
                    roughness={0}
                    transmission={1}
                    ior={1.5}
                    chromaticAberration={1} // High chromatic aberration for that "insane" look
                    anisotropy={0.5}
                    color="#00f3ff"
                />
            </Icosahedron>
            {/* Inner Core */}
            <mesh scale={1}>
                <octahedronGeometry args={[1, 0]} />
                <meshBasicMaterial wireframe color="#b026ff" />
            </mesh>
        </Float>
    );
};

const About = () => {
    return (
        <section id="about" className="min-h-screen w-full flex flex-col md:flex-row items-center justify-center relative bg-cosmic-bg overflow-hidden py-20">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-ios-blue/10 to-neon-violet/10 pointer-events-none" />

            <div className="w-full md:w-1/2 h-[50vh] md:h-screen flex items-center justify-center relative z-10">
                <div className="w-full h-full">
                    <Canvas camera={{ position: [0, 0, 6] }}>
                        <Suspense fallback={null}>
                            <ambientLight intensity={0.5} />
                            <pointLight position={[10, 10, 10]} intensity={1} />
                            <Artifact />
                            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
                        </Suspense>
                    </Canvas>
                </div>
                <p className="absolute bottom-10 left-10 text-xs text-gray-500 font-mono">INTERACTIVE ARTIFACT DETECTED</p>
            </div>

            <div className="w-full md:w-1/2 p-10 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-5xl md:text-7xl font-orbitron font-bold text-white mb-8 tracking-tighter">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-ios-blue to-neon-cyan">SYSTEM</span> CORE
                    </h2>

                    <div className="space-y-8 text-xl font-inter text-gray-300 font-light leading-relaxed">
                        <p className="border-l-2 border-ios-blue pl-6 py-2 backdrop-blur-sm bg-white/5 rounded-r-lg">
                            Passionate <strong className="text-white">MERN Stack Developer</strong> with a strong focus on <strong className="text-white">AI-Powered Solutions</strong>.
                        </p>
                        <p>
                            I build scalable web applications and AI-driven dashboards that solve real-world problems. My goal is to fuse <span className="text-neon-violet glow-text">Human Creativity</span> with <span className="text-neon-cyan">Machine Intelligence</span>.
                        </p>

                        <div className="flex gap-4 mt-8 flex-wrap">
                            {['MERN Stack', 'Artificial Intelligence', 'Machine Learning', 'Data Analysis', 'Web Automation'].map((tag) => (
                                <span key={tag} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-mono text-neon-cyan hover:bg-neon-cyan hover:text-black transition-colors">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
