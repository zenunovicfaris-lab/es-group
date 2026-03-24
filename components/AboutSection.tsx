'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const ease = [0.22, 1, 0.36, 1]

const stats = [
  { number: 20, suffix: '+', label: 'Godina iskustva', desc: 'U stolariji i ugradnji' },
  { number: 500, suffix: '+', label: 'Zadovoljnih klijenata', desc: 'Sarajevo i šire' },
  { number: 4, suffix: '', label: 'Premium brenda', desc: 'REHAU · SCHUCO · VEKA · Salamander' },
  { number: 100, suffix: '%', label: 'Garancija', desc: 'Na sve naše proizvode' },
]

const bulletPoints = [
  'Vlastita proizvodnja – kontrola kvaliteta od A do Ž',
  'Ugradnja na terenu – Sarajevo i okolina',
  'Mjerenje i savjetovanje besplatno',
  'Garancija na sve proizvode',
  'Brendovi: REHAU, SCHUCO, VEKA, Salamander',
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1500
    const startTime = performance.now()

    function tick(now: number) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      start = Math.round(eased * target)
      setCount(start)
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [isInView, target])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <div ref={sectionRef} className="bg-warm-white py-20 md:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="relative"
          >
            {/* Watermark */}
            <span className="font-cormorant text-[80px] lg:text-[120px] font-bold text-primary/[0.06] leading-none select-none absolute -left-2 lg:-left-4 -top-6 lg:top-0 pointer-events-none" aria-hidden="true">
              ES-GROUP
            </span>

            <div className="relative">
              <span className="font-jost text-xs text-primary uppercase tracking-[0.25em]">
                O NAMA
              </span>
              <span className="gold-line my-4" />
              <h2 className="font-cormorant font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight text-[#1a1a18] mb-6">
                Stolarija koja traje – direktno od proizvođača
              </h2>
              <p className="font-jost text-muted leading-relaxed text-sm md:text-base mb-4">
                Es-Group je sarajevska firma s dugogodišnjim iskustvom u proizvodnji
                i ugradnji PVC i ALU stolarije. Radimo direktno za vas – bez posrednika,
                po mjerama vašeg doma.
              </p>
              <p className="font-jost text-muted leading-relaxed text-sm md:text-base mb-8">
                Svaki prozor, svaka vrata, svaka ograda – rađeni su s pažnjom i
                isporučeni s garancijom. Vaše zadovoljstvo je naš standard.
              </p>

              <ul className="space-y-3">
                {bulletPoints.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease }}
                    className="flex items-start gap-3 font-jost text-sm text-[#1a1a18]"
                  >
                    <span className="text-primary mt-0.5 shrink-0">◆</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right column – Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.12, ease }}
                className="bg-cream border border-primary/15 p-6 md:p-8 relative overflow-hidden"
              >
                {/* Corner decoration */}
                <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" aria-hidden="true" />
                <span className="font-cormorant font-bold text-4xl md:text-5xl text-primary block">
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                </span>
                <span className="font-jost font-semibold text-[#1a1a18] text-xs sm:text-sm uppercase tracking-wide mt-1 block">
                  {stat.label}
                </span>
                <span className="font-jost text-muted text-xs mt-1 block">
                  {stat.desc}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
