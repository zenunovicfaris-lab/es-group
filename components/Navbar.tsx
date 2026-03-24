'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'O nama', href: '#o-nama', num: '01' },
  { label: 'Usluge', href: '#usluge', num: '02' },
  { label: 'Ponuda', href: '#ponuda', num: '03' },
  { label: 'Portfolio', href: '#portfolio', num: '04' },
  { label: 'Kontakt', href: '#kontakt', num: '05' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <nav
      role="navigation"
      aria-label="Glavna navigacija"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0f0f0d]/96 backdrop-blur-md border-b border-primary/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#hero" className="relative z-50 shrink-0">
          <Image
            src="/logo/es-group-logo.png"
            alt="Es-Group logo"
            height={52}
            width={140}
            priority
            sizes="140px"
            className="h-[44px] w-auto sm:h-[52px]"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-jost text-sm text-white/80 hover:text-white transition-colors duration-300 py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-primary w-0 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href="#kontakt"
            className="border border-primary text-primary font-jost text-sm px-5 py-2 hover:bg-primary hover:text-dark transition-all duration-300"
          >
            Zatražite ponudu
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label={mobileOpen ? 'Zatvori meni' : 'Otvori meni'}
          className="lg:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-px bg-primary origin-center"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-px bg-primary"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-px bg-primary origin-center"
          />
        </button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#0f0f0d]/98 z-40 flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-4 group"
                >
                  <span className="font-jost text-xs text-primary/50 tracking-widest">
                    {link.num}
                  </span>
                  <span className="font-cormorant text-3xl sm:text-4xl text-white group-hover:text-primary transition-colors duration-300">
                    {link.label}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href="#kontakt"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.4 }}
                onClick={() => setMobileOpen(false)}
                className="mt-4 border border-primary text-primary font-jost text-sm px-8 py-3 hover:bg-primary hover:text-dark transition-all duration-300"
              >
                Zatražite ponudu
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
