'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const ease = [0.22, 1, 0.36, 1]

interface Brand {
  src: string
  alt: string
  desc: string
}

const brands: Brand[] = [
  { src: '/brendovi/REHAU.png', alt: 'REHAU', desc: 'Premium PVC sistemi' },
  { src: '/brendovi/Schuco.png', alt: 'SCHUCO', desc: 'ALU sistemi' },
  { src: '/brendovi/VEKA.png', alt: 'VEKA', desc: 'PVC profili' },
  { src: '/brendovi/Salamander.png', alt: 'Salamander', desc: 'PVC stolarija' },
]

export default function BrandsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} className="bg-[#0f0f0d] border-t border-primary/30 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="font-cormorant italic text-primary/80 text-center text-lg md:text-xl mb-10"
        >
          Radimo isključivo s certificiranim brendovima
        </motion.p>

        {/* Brand logos */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.alt}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease }}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="relative h-14 w-36 transition-all duration-300 group-hover:scale-105">
                <Image
                  src={brand.src}
                  alt={brand.alt}
                  fill
                  style={{ objectFit: 'contain' }}
                  sizes="144px"
                  className="opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <p className="font-jost text-xs text-white/25 uppercase tracking-widest group-hover:text-primary/60 transition-colors duration-300">
                {brand.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
