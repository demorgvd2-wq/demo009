import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import Stars from '../canvas/Stars';
import NET from 'vanta/dist/vanta.net.min';
import * as THREE from 'three';

const Hero = () => {
    const vantaRef = useRef(null);
    const [vantaEffect, setVantaEffect] = useState(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    useEffect(() => {
        if (!vantaEffect) {
            setVantaEffect(NET({
                el: vantaRef.current,
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.00,
                minWidth: 200.00,
                scale: 1.00,
                scaleMobile: 1.00,
                color: 0x3f0b83, // Electric Violet
                backgroundColor: 0x050510,
                points: 12.00,
                maxDistance: 22.00,
                spacing: 18.00,
                THREE: THREE // Pass THREE instance
            }))
        }
        return () => {
            if (vantaEffect) vantaEffect.destroy()
        }
    }, [vantaEffect]);

    return (
        <section id="hero" className="relative w-full h-screen mx-auto overflow-hidden">
            {/* Vanta Background */}
            <div ref={vantaRef} className="absolute inset-0 z-0 opacity-60" />

            {/* Middle Layer: Three.js Hologram */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.5} />
                        <directionalLight position={[10, 10, 5]} intensity={2} color="#00f3ff" />
                        <Float speed={4} rotationIntensity={1} floatIntensity={1}>
                            <mesh position={[0, -0.5, 0]} scale={[1.8, 1.8, 1.8]}>
                                <sphereGeometry args={[1, 128, 128]} />
                                <MeshDistortMaterial
                                    color="#ffffff"
                                    emissive="#b026ff" // Neon Violet glow
                                    emissiveIntensity={0.5}
                                    roughness={0.1}
                                    metalness={1}
                                    distort={0.4}
                                    speed={3}
                                />
                            </mesh>
                        </Float>
                        {/* Secondary Particles */}
                        <Stars count={2000} factor={4} />
                    </Suspense>
                </Canvas>
            </div>

            {/* Foreground: Cinematic Typography */}
            <div className="absolute inset-0 z-20 flex flex-col justify-center items-center pointer-events-none px-6">
                <motion.div style={{ y: y2 }} className="text-center relative">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 1.2, ease: "circOut" }}
                        className="text-6xl md:text-9xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tighter drop-shadow-[0_0_30px_rgba(176,38,255,0.6)]"
                    >
                        RUGVED
                    </motion.h1>

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 1.2, delay: 0.2, ease: "circOut" }}
                        className="text-6xl md:text-9xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-neon-cyan to-white/20 tracking-tighter -mt-4 md:-mt-8 z-10 relative mix-blend-screen"
                    >
                        KADU
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="mt-8 text-xl md:text-2xl font-inter text-ios-blue font-light tracking-[0.2em] uppercase glow-text"
                    >
                        MERN Stack | AI & Machine Learning Enthusiast
                    </motion.p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-32 flex gap-8 pointer-events-auto"
                >
                    <button className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold hover:bg-white/20 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,122,255,0.3)]">
                        Explore System
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
