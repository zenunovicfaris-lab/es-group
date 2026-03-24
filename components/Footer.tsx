'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'

const footerProducts = [
  'PVC Prozori i Vrata',
  'ALU Prozori i Vrata',
  'Klizni Sistemi',
  'Staklene Ograde',
  'Roletne i Komarnici',
]

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0d] border-t-2 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Column 1 – Brand */}
          <div>
            <Image
              src="/logo/es-group-logo.png"
              alt="Es-Group logo"
              height={70}
              width={160}
              sizes="160px"
              className="h-[60px] sm:h-[70px] w-auto"
            />
            <span className="gold-line my-4" />
            <p className="font-cormorant italic text-white/50 text-base">
              Stolarija po mjeri. Kvalitet koji traje.
            </p>
            <p className="font-jost text-white/30 text-xs mt-2">
              Sarajevo i okolina · Od 2004.
            </p>
            <motion.a
              href="https://www.instagram.com/esgroupsarajevo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15 }}
              className="inline-block mt-4"
              aria-label="Es-Group Instagram"
            >
              <Instagram className="w-5 h-5 text-white/40 hover:text-primary transition-colors" />
            </motion.a>
          </div>

          {/* Column 2 – Products */}
          <div>
            <span className="font-jost text-primary text-xs uppercase tracking-[0.2em] block">
              PROIZVODI
            </span>
            <span className="gold-line my-4" />
            <ul className="space-y-3">
              {footerProducts.map((product) => (
                <li key={product}>
                  <a
                    href="#usluge"
                    className="font-jost text-white/50 text-sm hover:text-primary hover:translate-x-1 transition-all duration-300 inline-block"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Contact */}
          <div>
            <span className="font-jost text-primary text-xs uppercase tracking-[0.2em] block">
              KONTAKT
            </span>
            <span className="gold-line my-4" />
            <ul className="space-y-3 font-jost text-white/50 text-sm">
              <li>Zavidovička 26, Sarajevo</li>
              <li>
                <a
                  href="tel:+38762205542"
                  className="hover:text-primary transition-colors"
                >
                  +387 62 205 542
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/esgroupsarajevo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  @esgroupsarajevo
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.08] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-jost text-white/25 text-xs">
            © 2025 Es-Group. Sva prava zadržana.
          </span>
          <span className="font-jost text-white/25 text-xs">
            Stolarija <span className="text-primary/50">·</span> Sarajevo
          </span>
        </div>
      </div>
    </footer>
  )
}
