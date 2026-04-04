"use client"

import React, { useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { BsArrowRight } from 'react-icons/bs'
import { InteractiveGridPattern } from '@/components/magicui/interactive-grid-pattern'
import { cn } from '@/lib/utils'
import { useCursor } from "@/context/CursorContext";

const projects = [
  {
    id: "e-commerce-platform",
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "/work-1.webp",
    description: "A full-featured e-commerce solution with real-time inventory and seamless payments.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Stripe"]
  },
  {
    id: "digital-portfolio",
    title: "Taxi-ritje",
    category: "Taxi Booking App",
    image: "/work-2.webp",
    description: "A comprehensive taxi booking platform for the Netherlands featuring real-time tracking and seamless payments.",
    tags: ["Next.js", "WebSockets", "Stripe", "Google Maps"]
  },
  {
    id: "saas-dashboard",
    title: "SaaS Dashboard",
    category: "Full Stack",
    image: "/work-3.webp",
    description: "Comprehensive analytics dashboard with data visualization and team collaboration tools.",
    tags: ["React", "Node.js", "PostgreSQL", "Recharts"]
  },
  {
    id: "mobile-app",
    title: "Bantu Pay",
    category: "Mobile Wallet Landing Page",
    image: "/work-4.webp",
    description: "A high-conversion landing page for a modern mobile wallet, designed to drive user acquisition.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"]
  }
]

const ProjectsPage = () => {
  const { setCursorVariant } = useCursor();

  const handleMouseEnter = useCallback(() => {
    if (window.innerWidth > 768) {
      setCursorVariant('work');
    }
  }, [setCursorVariant]);

  const handleMouseLeave = useCallback(() => {
    if (window.innerWidth > 768) {
      setCursorVariant('default');
    }
  }, [setCursorVariant]);

  return (
    <div className="min-h-screen w-full bg-black text-white selection:bg-[#442185]/30">
      <div className="fixed inset-0 z-0">
        <InteractiveGridPattern
          className={cn(
            "[mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]",
            "opacity-40"
          )}
          width={120}
          height={120}
          squares={[16, 16]}
        />
      </div>

      <main className="relative z-10 pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-montserrat uppercase tracking-tighter mb-6 overflow-hidden">
            {"Our ".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.33, 1, 0.68, 1] }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
            <span className="animate-gradient-text inline-block">
              {"Projects".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: (4 + i) * 0.05, ease: [0.33, 1, 0.68, 1] }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl font-light">
            A curated selection of our most impactful digital experiences, 
            crafted with technical excellence and creative vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <Link 
              key={project.id} 
              href={`/projects/${project.id}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white/5 border border-white/10 group-hover:border-[#442185] group-hover:shadow-[0_0_15px_rgba(68,33,133,0.6)] transition-all duration-500">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="animate-gradient-text text-sm font-medium mb-2 block uppercase tracking-widest">
                        {project.category}
                      </span>
                      <h3 className="text-2xl font-bold font-montserrat uppercase tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                    <div className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <BsArrowRight size={24} />
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <p className="text-white/50 font-light leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="text-[10px] px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 uppercase tracking-tighter"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default ProjectsPage
