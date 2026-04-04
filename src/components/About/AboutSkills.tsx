"use client"

import { motion } from 'framer-motion'
import { Code2, Smartphone, Zap, Cog, Network, Bot, Braces, MessageSquare, UserCheck, Terminal } from 'lucide-react'
import { useRef } from 'react'

const SoftwareVibe = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [-10, 10],
                        opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                        duration: 4 + Math.random() * 2,
                        repeat: Infinity,
                        repeatType: "reverse",
                    }}
                    className="absolute font-mono text-[9px] text-purple-500/50 whitespace-nowrap"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                >
                    {i % 3 === 0 ? "import { ... }" : i % 3 === 1 ? "export default ..." : "interface Type { ... }"}
                </motion.div>
            ))}
            
            {/* Floating icons for Software Development */}
            {[...Array(4)].map((_, i) => (
                <motion.div
                    key={`icon-${i}`}
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                        duration: 5 + Math.random() * 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute opacity-20"
                    style={{
                        left: `${10 + i * 25}%`,
                        top: `${20 + (i % 2) * 40}%`,
                    }}
                >
                    {i % 2 === 0 ? <Code2 size={24} className="text-purple-500" /> : <Terminal size={24} className="text-indigo-500" />}
                </motion.div>
            ))}

            <svg className="absolute inset-0 w-full h-full">
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(168, 85, 247, 0.1)" strokeWidth="0.5"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Connection lines */}
                <motion.path
                    d="M 0 100 Q 250 150 500 100 T 1000 100"
                    stroke="rgba(168, 85, 247, 0.15)"
                    strokeWidth="1"
                    fill="none"
                    animate={{ d: ["M 0 100 Q 250 150 500 100 T 1000 100", "M 0 120 Q 250 80 500 120 T 1000 120", "M 0 100 Q 250 150 500 100 T 1000 100"] }}
                    transition={{ duration: 10, repeat: Infinity }}
                />
                
                {/* Pulsing nodes */}
                {[...Array(4)].map((_, i) => (
                    <motion.circle
                        key={i}
                        cx={`${20 + i * 20}%`}
                        cy={`${40 + (i % 2) * 20}%`}
                        r="3"
                        fill="rgba(168, 85, 247, 0.3)"
                        animate={{ r: [3, 5, 3], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.7 }}
                    />
                ))}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <Braces className="w-48 h-48 text-purple-500/5 rotate-6" />
            </div>
        </div>
    )
}

const MobileVibe = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.5, 0.2],
                        rotate: [0, 10, 0],
                    }}
                    transition={{
                        duration: 4 + Math.random() * 2,
                        repeat: Infinity,
                    }}
                    className="absolute"
                    style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                    }}
                >
                    <Smartphone className="text-blue-500 w-24 h-24" />
                </motion.div>
            ))}
            <svg className="absolute inset-0 w-full h-full">
                <motion.circle
                    cx="50%"
                    cy="50%"
                    r="100"
                    fill="transparent"
                    stroke="rgba(59, 130, 246, 0.2)"
                    strokeWidth="1"
                    strokeDasharray="5 5"
                    animate={{ r: [100, 150, 100], opacity: [0.1, 0.3, 0.1], rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                    d="M 0 50 H 1000"
                    stroke="rgba(59, 130, 246, 0.1)"
                    strokeWidth="1"
                    animate={{ y: [-10, 10] }}
                    transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                />
            </svg>
        </div>
    )
}

const AssistantVibe = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        x: [0, 30, 0],
                        y: [0, -30, 0],
                        rotate: [0, 15, 0],
                    }}
                    transition={{
                        duration: 6 + Math.random() * 3,
                        repeat: Infinity,
                        repeatType: "reverse",
                    }}
                    className="absolute"
                    style={{
                        left: `${Math.random() * 90}%`,
                        top: `${Math.random() * 90}%`,
                    }}
                >
                    <MessageSquare className="text-purple-400 w-10 h-10" />
                </motion.div>
            ))}
            <svg className="absolute inset-0 w-full h-full">
                <motion.path
                    d="M 10% 10% L 90% 90% M 90% 10% L 10% 90%"
                    stroke="rgba(168, 85, 247, 0.2)"
                    strokeWidth="1"
                    strokeDasharray="10 10"
                    animate={{ strokeDashoffset: [0, 100] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                    d="M 50% 0 V 100% M 0 50% H 100%"
                    stroke="rgba(168, 85, 247, 0.15)"
                    strokeWidth="1"
                    strokeDasharray="5 5"
                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                />
            </svg>
        </div>
    )
}

const AutomationVibe = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        x: [Math.random() * 100, Math.random() * 400],
                        y: [Math.random() * 100, Math.random() * 400],
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 5 + Math.random() * 5,
                        repeat: Infinity,
                        repeatType: "reverse",
                    }}
                    className="absolute"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                >
                    {i % 2 === 0 ? <Cog className="text-purple-500 w-12 h-12" /> : <Network className="text-purple-400 w-16 h-16" />}
                </motion.div>
            ))}
            <svg className="absolute inset-0 w-full h-full">
                <motion.path
                    d="M 0 50 Q 250 100 500 50 T 1000 50"
                    fill="transparent"
                    stroke="rgba(168, 85, 247, 0.2)"
                    strokeWidth="2"
                    strokeDasharray="20 10"
                    animate={{
                        d: [
                            "M 0 50 Q 250 100 500 50 T 1000 50",
                            "M 0 50 Q 250 0 500 50 T 1000 50",
                            "M 0 50 Q 250 100 500 50 T 1000 50"
                        ],
                        strokeDashoffset: [0, 100]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <motion.path
                    d="M 100 0 V 1000 M 200 0 V 1000 M 300 0 V 1000"
                    stroke="rgba(168, 85, 247, 0.1)"
                    strokeWidth="0.5"
                    animate={{ opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 5, repeat: Infinity }}
                />
            </svg>
        </div>
    )
}

const skills = [
    {
        title: "Software Development",
        icon: <Code2 className="w-8 h-8" />,
        description: "Building scalable, high-performance web applications with modern architectures. Expertise in React, Next.js, and robust backend solutions.",
        color: "from-purple-500 to-indigo-500",
        delay: 0.1,
        vibe: <SoftwareVibe />
    },
    {
        title: "Mobile Development",
        icon: <Smartphone className="w-8 h-8" />,
        description: "Crafting seamless cross-platform mobile experiences using React Native. Focused on fluid UI/UX and native performance.",
        color: "from-indigo-500 to-blue-500",
        delay: 0.2,
        vibe: <MobileVibe />
    },
    {
        title: "Automation Expert",
        icon: <Bot className="w-8 h-8" />,
        description: "Streamlining workflows with intelligent scripts and bots. Specialized in Python automation, web scraping, and process optimization.",
        color: "from-purple-600 to-pink-500",
        delay: 0.3,
        vibe: <AutomationVibe />
    },
    {
        title: "Virtual Assistant",
        icon: <UserCheck className="w-8 h-8" />,
        description: "Providing high-level technical and administrative support. Expert in project management, organization, and digital efficiency.",
        color: "from-blue-500 to-purple-500",
        delay: 0.4,
        vibe: <AssistantVibe />
    }
]

const AboutSkills = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    
    return (
        <section ref={containerRef} className="py-24 relative bg-black overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-sm uppercase tracking-[0.3em] animate-gradient-text font-bold mb-4">Expertise</h2>
                    <h3 className="text-4xl md:text-6xl font-black font-montserrat text-white uppercase tracking-tighter">
                        What I <span className="animate-gradient-text">Do Best</span>
                    </h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: skill.delay }}
                            whileHover={{ y: -10 }}
                            className="relative group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all duration-500 overflow-hidden"
                        >
                            {/* Skill specific vibe background */}
                            {skill.vibe}

                            <div className="relative z-10">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(168,85,247,0.3)] group-hover:scale-110 transition-transform duration-500`}>
                                    {skill.icon}
                                </div>
                                
                                <h4 className="text-2xl font-bold font-montserrat text-white mb-4 uppercase tracking-tight">
                                    {skill.title}
                                </h4>
                                
                                <p className="text-white/60 leading-relaxed font-light">
                                    {skill.description}
                                </p>

                                <div className="mt-8 flex items-center gap-2 animate-gradient-text font-medium text-sm group-hover:gap-4 transition-all">
                                    <Zap className="w-4 h-4 fill-current" />
                                    <span className="uppercase tracking-widest">Mastery</span>
                                </div>
                            </div>

                            {/* Glow effect on hover */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-0 group-hover:opacity-10 transition duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
            </div>
        </section>
    )
}

export default AboutSkills
