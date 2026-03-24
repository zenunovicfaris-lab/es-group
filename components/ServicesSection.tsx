'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Square,
  Layers,
  ArrowLeftRight,
  Shield,
  ChevronDown,
  Ruler,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

interface Service {
  icon: LucideIcon
  title: string
  desc: string
  tag: string
  brands: string
}

const services: Service[] = [
  {
    icon: Square,
    title: 'PVC Prozori i Vrata',
    desc: 'Energetski efikasni PVC profili vrhunske kvalitete. Višestruko ostakljenje, toplinska i zvučna izolacija.',
    tag: 'PVC sistemi',
    brands: 'REHAU · VEKA · Salamander',
  },
  {
    icon: Layers,
    title: 'ALU Prozori i Vrata',
    desc: 'Elegantan aluminijum za modernu arhitekturu. Idealno za veće otvore i poslovne objekte.',
    tag: 'ALU sistemi',
    brands: 'SCHUCO sistemi',
  },
  {
    icon: ArrowLeftRight,
    title: 'Klizni Sistemi',
    desc: 'Klizna vrata i harmonika sistemi koji spajaju unutrašnji i vanjski prostor. Elegantno i funkcionalno.',
    tag: 'Klizni sistemi',
    brands: 'PVC · ALU · Staklo',
  },
  {
    icon: Shield,
    title: 'Staklene Ograde',
    desc: 'Staklene i ALU ograde za terase, balkone i stepenice. Moderan izgled uz maksimalnu sigurnost.',
    tag: 'Ograde',
    brands: 'Kaljeno staklo',
  },
  {
    icon: ChevronDown,
    title: 'Roletne i Komarnici',
    desc: 'Vanjske roletne za zaštitu od sunca i vremenskih uvjeta. Ugrađeni komarnici za sve tipove prozora.',
    tag: 'Dodaci',
    brands: 'Ugradnja u dan',
  },
  {
    icon: Ruler,
    title: 'Mjerenje i Savjetovanje',
    desc: 'Dolazimo na adresu, izmjerimo, savjetujemo i damo preciznu ponudu – bez skrivenih troškova.',
    tag: 'Servis',
    brands: 'Besplatno · Sarajevo',
  },
]

function ServiceCard({ service, index, isInView }: { service: Service; index: number; isInView: boolean }) {
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease }}
      className="bg-dark-2 p-7 md:p-8 group cursor-default relative overflow-hidden hover:bg-[#222220] transition-colors duration-500"
    >
      {/* Corner decoration */}
      <span
        className="absolute top-0 right-0 w-6 h-6 border-t border-r border-primary/30 group-hover:w-10 group-hover:h-10 group-hover:border-primary transition-all duration-500"
        aria-hidden="true"
      />

      {/* Tag + brands */}
      <div className="font-jost text-[10px] uppercase tracking-widest text-primary/60 mb-4 relative z-10">
        {service.tag} · {service.brands}
      </div>

      {/* Icon */}
      <Icon
        className="text-primary/60 w-9 h-9 mb-5 group-hover:text-primary transition-colors duration-300 relative z-10"
        strokeWidth={1.2}
        aria-hidden="true"
      />

      {/* Title */}
      <h3 className="font-cormorant font-semibold text-white text-2xl md:text-3xl mb-3 relative z-10">
        {service.title}
      </h3>

      {/* Description */}
      <p className="font-jost text-white/45 text-sm leading-relaxed relative z-10">
        {service.desc}
      </p>

      {/* Bottom gold line */}
      <span
        className="h-px bg-primary w-0 group-hover:w-full transition-all duration-700 absolute bottom-0 left-0"
        aria-hidden="true"
      />
    </motion.div>
  )
}

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div ref={ref} className="bg-[#0f0f0d] grain-overlay relative py-20 md:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="font-jost text-xs text-primary uppercase tracking-[0.25em] block"
          >
            NAŠE USLUGE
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
            Sve što vaš dom treba
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-jost text-white/50 text-sm md:text-base mt-4 max-w-lg mx-auto"
          >
            Od prvog mjerenja do finalne ugradnje – brinemo o svakom detalju
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </div>
  )
}
