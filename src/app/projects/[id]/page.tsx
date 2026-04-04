"use client"

import React, { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import { BsArrowLeft, BsGithub, BsGlobe } from 'react-icons/bs'
import { InteractiveGridPattern } from '@/components/magicui/interactive-grid-pattern'
import { cn } from '@/lib/utils'
import { useCursor } from "@/context/CursorContext";

const projectsData = {
  "e-commerce-platform": {
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "/work-1.webp",
    demoUrl: "https://arise-jewels-kecn.vercel.app/",
    description: "A full-featured e-commerce solution with real-time inventory and seamless payments. This project focused on creating a high-performance shopping experience with a focus on conversion and user retention.",
    fullDescription: "Built with Next.js 14 and Stripe integration, this platform provides a seamless shopping experience. It features a robust product management system, real-time inventory tracking, and a secure checkout process. The UI is designed with accessibility and performance in mind, ensuring a smooth experience across all devices.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Stripe", "Prisma", "PostgreSQL"],
    additionalImages: [
      "/work-1/1.png",
      "/work-1/2.png",
      "/work-1/3.png",
      "/work-1/4.png"
    ],
    challenges: "Handling complex state for the shopping cart and ensuring real-time sync across multiple tabs was a significant challenge that was resolved using custom hooks and local storage persistence.",
    results: "Increased mobile conversion rate by 25% and reduced page load times by 40% compared to the previous legacy system."
  },
  "digital-portfolio": {
    title: "Taxi-ritje",
    category: "Taxi Booking App",
    image: "/work-2.webp",
    demoUrl: "https://www.taxiritje.nl/en",
    description: "A comprehensive taxi booking platform for the Netherlands featuring real-time tracking and seamless payments.",
    fullDescription: "Taxi-ritje is a sophisticated taxi booking solution tailored for the Dutch market. Built with performance and reliability in mind, it features an intuitive booking flow, real-time driver tracking via WebSockets, and secure payment integration. The platform streamlines the entire process from ride request to final payment, providing a premium experience for both passengers and drivers.",
    tags: ["Next.js", "WebSockets", "Stripe", "Node.js", "Tailwind CSS", "Google Maps API"],
    additionalImages: [
      "/work-2/1.png",
      "/work-2/2.png",
      "/work-2/3.png",
      "/work-2/4.png"
    ],
    challenges: "Implementing real-time location tracking and synchronized state across multiple users using WebSockets while ensuring high availability and low latency.",
    results: "Successfully launched in the Netherlands, processing thousands of bookings with high user satisfaction ratings."
  },
  "saas-dashboard": {
    title: "SaaS Dashboard",
    category: "Full Stack",
    image: "/work-3.webp",
    demoUrl: "#",
    description: "Comprehensive analytics dashboard with data visualization and team collaboration tools.",
    fullDescription: "A powerful dashboard for SaaS companies to track their core metrics. It provides real-time data visualization using Recharts, allowing teams to monitor growth, churn, and revenue at a glance. Includes role-based access control and integrated team communication features.",
    tags: ["React", "Node.js", "PostgreSQL", "Recharts", "Express", "JWT"],
    additionalImages: [] as string[],
    challenges: "Architecting a scalable database schema to handle high-frequency data ingestion from various external APIs.",
    results: "Adopted by 5 early-stage startups within the first three months of launch, helping them streamline their data-driven decision-making."
  },
  "mobile-app": {
    title: "Bantu Pay",
    category: "Mobile Wallet Landing Page",
    image: "/work-4.webp",
    demoUrl: "https://www.bantu-pay.com/en",
    description: "A high-conversion landing page for a modern mobile wallet, designed to drive user acquisition and showcase key features.",
    fullDescription: "Bantu Pay's landing page is a masterclass in modern FinTech design. It was crafted to provide a seamless introduction to the Bantu Pay mobile wallet, highlighting its core features like instant transfers, currency exchange, and secure storage. The page features a clean, professional aesthetic that builds trust and encourages user sign-ups through clear calls to action and responsive design.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "UI/UX Design"],
    additionalImages: [
      "/work-4/1.png",
      "/work-4/2.png",
      "/work-4/3.png",
      "/work-4/4.png"
    ],
    challenges: "Designing a landing page that effectively communicates complex financial features in a simple, engaging way while maintaining high performance and accessibility.",
    results: "Significantly improved user engagement and conversion rates, providing a solid foundation for the mobile wallet's public launch."
  }
}

const ProjectDetail = () => {
  const params = useParams()
  const { setCursorVariant } = useCursor()
  const id = params.id as string
  const project = projectsData[id as keyof typeof projectsData]

  useEffect(() => {
    setCursorVariant('default')
  }, [setCursorVariant])

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects" className="text-[#442185] hover:underline">Back to Projects</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-black text-white selection:bg-[#442185]/30">
      <div className="fixed inset-0 z-0">
        <InteractiveGridPattern
          className={cn(
            "[mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]",
            "opacity-20"
          )}
          width={120}
          height={120}
          squares={[16, 16]}
        />
      </div>

      <main className="relative z-10 pt-32 pb-20 px-4 md:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/projects" className="inline-flex items-center gap-2 text-white/60 hover:text-[#442185] transition-colors group">
            <BsArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="animate-gradient-text text-sm font-medium mb-2 block uppercase tracking-[0.2em]">
            {project.category}
          </span>
          <h1 className="text-4xl md:text-7xl font-bold font-montserrat uppercase tracking-tighter mb-12 animate-gradient-text overflow-hidden">
            {project.title.split("").map((char, i) => (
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
          </h1>

          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 mb-12">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Additional Images */}
          {project.additionalImages && project.additionalImages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              {project.additionalImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative aspect-video rounded-2xl overflow-hidden border border-white/10"
                >
                  <Image
                    src={img}
                    alt={`${project.title} screenshot ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-12">
              <section>
                <h2 className="text-2xl font-bold font-montserrat uppercase mb-6 text-white/90">About the Project</h2>
                <p className="text-white/60 text-lg leading-relaxed font-light">
                  {project.fullDescription}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold font-montserrat uppercase mb-6 text-white/90">The Challenge</h2>
                <p className="text-white/60 text-lg leading-relaxed font-light">
                  {project.challenges}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold font-montserrat uppercase mb-6 text-white/90">The Result</h2>
                <p className="text-white/60 text-lg leading-relaxed font-light">
                  {project.results}
                </p>
              </section>
            </div>

            <div className="space-y-8">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <h3 className="text-sm font-bold uppercase tracking-widest animate-gradient-text mb-6">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-white/80 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <Link 
                  href={project.demoUrl} 
                  target={project.demoUrl === "#" ? "_self" : "_blank"}
                  className="w-full flex items-center justify-center gap-3 bg-white text-black py-4 rounded-2xl font-bold hover:bg-[#442185] hover:text-white transition-all duration-300"
                >
                  <BsGlobe size={20} />
                  Live Demo
                </Link>
                <button className="w-full flex items-center justify-center gap-3 bg-white/5 border border-white/10 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all duration-300">
                  <BsGithub size={20} />
                  Source Code
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default ProjectDetail
