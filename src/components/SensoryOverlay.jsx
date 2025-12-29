import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SensoryOverlay = ({ activeEffects }) => {
    return (
        <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
            {/* --- RAIN EFFECT --- */}
            <AnimatePresence>
                {activeEffects.includes('rain') && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-blue-900/10"
                    >
                        {/* Simple CSS Rain Generator */}
                        {[...Array(50)].map((_, i) => (
                            <div
                                key={i}
                                className="rain-drop"
                                style={{
                                    left: `${Math.random() * 100}vw`,
                                    animationDuration: `${0.5 + Math.random()}s`,
                                    animationDelay: `${Math.random()}s`
                                }}
                            />
                        ))}
                        {/* Vignette for Storm mood */}
                        <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/40" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- HEAT EFFECT --- */}
            <AnimatePresence>
                {activeEffects.includes('heat') && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                        style={{
                            background: 'radial-gradient(circle at center, rgba(255,150,50,0.2) 0%, rgba(255,50,0,0.4) 100%)',
                            mixBlendMode: 'overlay',
                        }}
                    >
                        {/* Heat Haze Texture (Optional, simplifed) */}
                        <div className="w-full h-full backdrop-blur-[1px]" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- COLD EFFECT --- */}
            <AnimatePresence>
                {activeEffects.includes('cold') && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                        style={{
                            background: 'radial-gradient(circle at center, rgba(200,240,255,0.2) 0%, rgba(0,100,255,0.3) 100%)',
                            mixBlendMode: 'hard-light',
                        }}
                    >
                        {/* Frost edges */}
                        <div className="absolute inset-0 border-[50px] border-white/20 blur-2xl rounded-[100px]" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- SCENT EFFECT (Visual Waves) --- */}
            <AnimatePresence>
                {activeEffects.includes('scent') && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        {[...Array(3)].map((_, i) => (
                            <div
                                key={i}
                                className="scent-wave"
                                style={{ animationDelay: `${i * 1.5}s` }}
                            />
                        ))}
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="text-white/80 font-light text-2xl tracking-[0.5em] uppercase blur-[1px]"
                        >
                            Lavender Mist
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SensoryOverlay;
