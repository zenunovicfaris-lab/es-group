'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const ease = [0.22, 1, 0.36, 1]

interface Project {
  title: string
  tag: string
  src: string
}

const projects: Project[] = [
  {
    title: 'Klizni sistem',
    tag: 'Terasa / Balkon',
    src: '/ponuda/klizni-sistemi/ograda.jpg',
  },
  {
    title: 'ALU ograda',
    tag: 'Balkon / Stepenice',
    src: '/ponuda/klizni-sistemi/ograda-2.jpg',
  },
  {
    title: 'PVC prozori',
    tag: 'Stambeni objekat',
    src: '/ponuda/klizni-sistemi/pvc-prozori.jpg',
  },
  {
    title: 'Ulazna vrata',
    tag: 'Ulaz u objekat',
    src: '/ponuda/ulazna-vrata/ulazna-1.jpg',
  },
  {
    title: 'Stolarija po mjeri',
    tag: 'Kompletna ugradnja',
    src: '/ponuda/klizni-sistemi/stolarija.jpg',
  },
  {
    title: 'PVC vrata',
    tag: 'Unutarnja vrata',
    src: '/ponuda/klizni-sistemi/vrata.jpg',
  },
]

function ProjectCard({ project, index, isInView }: { project: Project; index: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease }}
      className="aspect-[4/3] relative overflow-hidden group cursor-default"
    >
      {/* Image */}
      <Image
        src={project.src}
        alt={project.title}
        fill
        style={{ objectFit: 'cover' }}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="transition-transform duration-700 group-hover:scale-[1.08]"
      />

      {/* Default overlay – always visible, darker at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />

      {/* Tag – always visible */}
      <div className="absolute top-3 left-3 z-10">
        <span className="bg-dark/70 text-primary/80 font-jost text-[10px] uppercase tracking-widest border border-primary/20 px-2 py-1">
          {project.tag}
        </span>
      </div>

      {/* Title at bottom – always visible */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h3 className="font-cormorant font-semibold text-white text-xl">
          {project.title}
        </h3>
      </div>

      {/* Golden overlay on hover */}
      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Golden border frame on hover */}
      <div className="absolute inset-2 border border-primary/0 group-hover:border-primary/60 transition-all duration-500" />
    </motion.div>
  )
}

export default function PortfolioSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div ref={ref} className="bg-[#0f0f0d] py-20 md:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="font-jost text-xs text-primary uppercase tracking-[0.25em] block"
          >
            NAŠI PROJEKTI
          </motion.span>
          <motion.span
            initial={{ width: 0 }}
            animate={isInView ? { width: 48 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="gold-line mx-auto my-4"
          />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="font-cormorant font-semibold text-white text-4xl md:text-5xl lg:text-6xl"
          >
            Radovi koji govore sami za sebe
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </div>
  )
}
