"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import { InteractiveGridPattern } from '@/components/magicui/interactive-grid-pattern'
import { cn } from '@/lib/utils'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const AboutHero = () => {
    return (
        <div className="min-h-screen w-full bg-black flex items-center justify-center relative overflow-hidden pt-20">
            {/* SVG Gradient Definition */}
            <svg width="0" height="0" className="absolute">
                <defs>
                    <linearGradient id="purple-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#442185" />
                        <stop offset="50%" stopColor="#7c3aed" />
                        <stop offset="100%" stopColor="#442185" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Background Grid with Purple Touch */}
            <div className="absolute inset-0 z-0 opacity-40">
                <InteractiveGridPattern
                    className={cn(
                        "[mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]",
                        "text-purple-500/10"
                    )}
                    width={100}
                    height={100}
                    squares={[10, 10]}
                />
            </div>
            
            {/* Radial Purple Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

            {/* Background Text: SOFTWARE ENGINEER */}
            <div className="absolute inset-0 flex items-center justify-center select-none overflow-hidden">
                <motion.h1 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 0.1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="text-[120px] md:text-[240px] font-black text-white tracking-tighter leading-[0.8] text-center flex flex-col items-center justify-center"
                >
                    <span>SOFTWARE</span>
                    <span>ENGINEER</span>
                </motion.h1>
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center">
                
                {/* Image Container */}
                <div className="relative w-[300px] md:w-[450px] lg:w-[500px] aspect-square flex items-center justify-center">
                    
                    {/* Nasir's Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative w-full h-full"
                    >
                        <Image
                            src="/me.png"
                            alt="Nasir Bashir"
                            fill
                            className="object-contain"
                            priority
                        />
                    </motion.div>
                </div>

                {/* Introductory Text */}
                <div className="w-full flex justify-between items-end mt-[-50px] md:mt-[-100px] px-4 md:px-12">
                    
                    {/* Left: Hi, I'm Nasir Bashir */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="max-w-[200px] md:max-w-xs"
                    >
                        <h2 className="text-white text-sm md:text-lg font-medium leading-relaxed uppercase tracking-widest">
                            Hi, I'm <br />
                            <span className="animate-gradient-text">Nasir Bashir</span>
                        </h2>
                        
                        {/* Socials Integrated */}
                        <div className="flex items-center gap-4 my-4">
                            <motion.a whileHover={{ y: -3 }} href="#" className="transition-all hover:brightness-150">
                                <Github size={18} stroke="url(#purple-gradient)" />
                            </motion.a>
                            <motion.a whileHover={{ y: -3 }} href="#" className="transition-all hover:brightness-150">
                                <Linkedin size={18} stroke="url(#purple-gradient)" />
                            </motion.a>
                            <motion.a whileHover={{ y: -3 }} href="#" className="transition-all hover:brightness-150">
                                <Twitter size={18} stroke="url(#purple-gradient)" />
                            </motion.a>
                            <motion.a whileHover={{ y: -3 }} href="#" className="transition-all hover:brightness-150">
                                <Mail size={18} stroke="url(#purple-gradient)" />
                            </motion.a>
                        </div>

                        <p className="text-white/40 text-[10px] md:text-xs mt-2 font-light">
                            Creative Solutions For Next-Gen Digital Products
                        </p>
                    </motion.div>

                    {/* Right: Presented By info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="text-right"
                    >
                        <p className="text-white/40 text-[10px] md:text-xs font-light uppercase tracking-widest">
                            Software Architect & Designer
                        </p>
                        <h3 className="animate-gradient-text text-sm md:text-lg font-medium mt-1 uppercase tracking-widest">
                            Nasir Bashir
                        </h3>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Purple Lines/Elements */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
        </div>
    )
}

export default AboutHero
