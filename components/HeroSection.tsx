'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const ease = [0.22, 1, 0.36, 1]

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const videoY = useTransform(scrollY, [0, 600], [0, 150])

  return (
    <div ref={ref} className="relative h-screen min-h-[680px] w-full overflow-hidden">
      {/* Video */}
      <motion.div style={{ y: videoY }} className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/hero-video.mp4"
          aria-hidden="true"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0d]/90 via-[#0f0f0d]/65 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 text-primary font-jost text-xs uppercase tracking-[0.2em] mb-6"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" className="text-primary" aria-hidden="true">
                <path d="M5 0L6.5 3.5L10 5L6.5 6.5L5 10L3.5 6.5L0 5L3.5 3.5Z" fill="currentColor" />
              </svg>
              Sarajevo · Od 2004. godine
            </motion.div>

            {/* H1 */}
            <h1 className="font-cormorant font-bold text-white text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
              {['Vaš dom', 'zaslužuje'].map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5, ease }}
                className="block text-primary"
              >
                više.
              </motion.span>
            </h1>

            {/* Gold line */}
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ duration: 0.8, delay: 0.7, ease }}
              className="block h-px bg-primary my-6"
            />

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease }}
              className="text-white/75 font-jost text-base md:text-lg leading-relaxed max-w-lg"
            >
              Kvalitetna stolarija po mjeri – PVC i ALU prozori, vrata, klizni sistemi
              i staklene ograde. Direktno od proizvođača, s garancijom.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1, ease }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <a
                href="tel:+38762205542"
                className="bg-primary text-dark font-jost font-semibold px-7 py-3.5 hover:bg-primary-dark transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] text-sm sm:text-base"
              >
                Pozovite odmah
              </a>
              <a
                href="#ponuda"
                className="border border-white/40 text-white font-jost px-7 py-3.5 hover:border-primary hover:text-primary transition-all duration-300 text-sm sm:text-base"
              >
                Pogledajte ponudu ↓
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom info bar */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-dark/40 backdrop-blur-sm py-4 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-white/60 font-jost text-xs uppercase tracking-widest">
          <span>Zavidovička 26, Sarajevo</span>
          <span className="text-primary">|</span>
          <a href="tel:+38762205542" className="hover:text-primary transition-colors">
            +387 62 205 542
          </a>
          <span className="text-primary">|</span>
          <a
            href="https://www.instagram.com/esgroupsarajevo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            @esgroupsarajevo
          </a>
        </div>
      </div>
    </div>
  )
}
