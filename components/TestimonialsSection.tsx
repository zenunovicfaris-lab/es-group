'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

interface Testimonial {
  name: string
  initials: string
  rating: number
  date: string
  text: string
  service: string
  location: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Amira Hodžić',
    initials: 'AH',
    rating: 5,
    date: 'Februar 2025',
    text: 'Naručila sam PVC prozore za cijelu kuću. Mjerenje na terenu, precizna ponuda i ugradnja završena za dva dana. Kvalitet odličan, buka sa ulice drastično smanjena. Preporučujem svima!',
    service: 'PVC prozori',
    location: 'Ilidža, Sarajevo',
  },
  {
    name: 'Kenan Bešić',
    initials: 'KB',
    rating: 5,
    date: 'Januar 2025',
    text: 'Klizni sistem za terasu – savršena realizacija. Tim je profesionalan, uredan i tačan. Cijena povoljna, a kvalitet na visokom nivou. Zadovoljan do maksimuma.',
    service: 'Klizni sistem',
    location: 'Novo Sarajevo',
  },
  {
    name: 'Selma Čović',
    initials: 'SC',
    rating: 5,
    date: 'Decembar 2024',
    text: 'ALU ulazna vrata po mjeri – izgledaju fantastično i odlično brtve. Brza isporuka, ugradnja bez problema. Es-Group su pravi stručnjaci za stolariju.',
    service: 'ALU vrata',
    location: 'Stari Grad, Sarajevo',
  },
  {
    name: 'Mirza Softić',
    initials: 'MS',
    rating: 5,
    date: 'Novembar 2024',
    text: 'Staklena ograda za balkon – moderno, sigurno i estetski besprijekorno. Savjetovali su me oko materijala, bez forsiranja skupljeg rješenja. Pošteni i stručni.',
    service: 'Staklena ograda',
    location: 'Centar, Sarajevo',
  },
  {
    name: 'Lejla Mujanović',
    initials: 'LM',
    rating: 5,
    date: 'Oktobar 2024',
    text: 'Roletne i komarnici za 6 prozora. Sve urađeno za pola dana, čisto i bez oštećenja. Sada imam mir od insekata i jako se osjeti razlika u temperaturi sobe. Hvala Es-Group!',
    service: 'Roletne i komarnici',
    location: 'Vogošća, Sarajevo',
  },
]

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="bg-white border border-primary/10 p-7 md:p-8 relative h-full flex flex-col">
      {/* Corner decoration */}
      <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" aria-hidden="true" />

      {/* Decorative quote */}
      <span className="font-cormorant text-8xl text-primary/20 absolute top-2 right-6 leading-none select-none pointer-events-none" aria-hidden="true">
        &ldquo;
      </span>

      {/* Stars */}
      <div className="font-cormorant text-lg text-primary mb-4" aria-label={`Ocjena: ${t.rating} od 5`}>
        {'★'.repeat(t.rating)}
      </div>

      {/* Text */}
      <p className="font-jost text-sm text-muted italic leading-relaxed flex-1">
        &ldquo;{t.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-6 pt-5 border-t border-primary/10">
        <div className="bg-dark text-primary font-cormorant font-bold text-lg rounded-full w-12 h-12 flex items-center justify-center shrink-0">
          {t.initials}
        </div>
        <div>
          <span className="font-jost font-semibold text-dark text-sm block">{t.name}</span>
          <span className="font-jost text-xs text-primary uppercase tracking-wide">
            {t.service} · {t.location}
          </span>
        </div>
      </div>

      {/* Verified */}
      <span className="font-jost text-xs text-green-600 mt-3 block">✓ Verificirana recenzija</span>
    </div>
  )
}

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [itemsPerView, setItemsPerView] = useState(1)

  useEffect(() => {
    function handleResize() {
      setItemsPerView(window.innerWidth >= 1024 ? 3 : 1)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - itemsPerView)

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }, [maxIndex])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }, [maxIndex])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [isPaused, next])

  return (
    <div
      ref={ref}
      className="bg-cream py-20 md:py-28 lg:py-36"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="font-jost text-xs text-primary uppercase tracking-[0.25em] block"
          >
            RECENZIJE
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
            className="font-cormorant font-semibold text-dark text-4xl md:text-5xl"
          >
            Šta kažu naši klijenti
          </motion.h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{
                x: itemsPerView === 1
                  ? `-${current * 100}%`
                  : `-${current * (100 / itemsPerView + 1.5)}%`,
              }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="shrink-0"
                  style={{
                    width:
                      itemsPerView === 1
                        ? '100%'
                        : `calc(${100 / itemsPerView}% - ${((itemsPerView - 1) * 24) / itemsPerView}px)`,
                  }}
                >
                  <TestimonialCard t={t} />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Arrows */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              aria-label="Prethodna recenzija"
              className="w-11 h-11 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:bg-primary hover:text-dark transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Idi na recenziju ${i + 1}`}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-primary w-6' : 'bg-primary/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Sljedeća recenzija"
              className="w-11 h-11 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:bg-primary hover:text-dark transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
