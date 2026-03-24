'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

const ulaznaVrataImages = [
  '/ponuda/ulazna-vrata/ulazna-glavna-slika.jpg',
  '/ponuda/ulazna-vrata/ulazna-1.jpg',
  '/ponuda/ulazna-vrata/ulazna-2.jpg',
  '/ponuda/ulazna-vrata/ulazna-3.jpg',
  '/ponuda/ulazna-vrata/ulazna-4.jpg',
  '/ponuda/ulazna-vrata/ulazna-5.jpg',
  '/ponuda/ulazna-vrata/ulazna-6.jpg',
]

const klizniImages = [
  '/ponuda/klizni-sistemi/ograda.jpg',
  '/ponuda/klizni-sistemi/ograda-2.jpg',
  '/ponuda/klizni-sistemi/pvc-prozori.jpg',
  '/ponuda/klizni-sistemi/pvc-prozori2.jpg',
  '/ponuda/klizni-sistemi/pvc-prozori-3.jpg',
  '/ponuda/klizni-sistemi/stolarija.jpg',
  '/ponuda/klizni-sistemi/vrata.jpg',
]

interface OLXProduct {
  id: string
  title: string
  subtitle: string
  price: string
  originalPrice?: string
  badge: string
  badgeColor: string
  features: string[]
  olxUrl: string
  images: string[]
  highlight: string
}

const products: OLXProduct[] = [
  {
    id: '62123661',
    title: 'Ulazna vrata po mjeri',
    subtitle: 'ALU i PVC sistemi · Garancija uključena',
    price: '1.300 KM',
    originalPrice: '1.600 KM',
    badge: 'AKCIJA',
    badgeColor: 'bg-red-600 text-white',
    features: [
      'Izrađeno po vašim mjerama',
      'ALU ili PVC po izboru',
      'Garancija uključena',
      'Ugradnja u cijeni',
      'Dostupno odmah',
    ],
    olxUrl: 'https://olx.ba/artikal/62123661',
    images: ulaznaVrataImages,
    highlight: 'Uštedite 300 KM',
  },
  {
    id: '58954126',
    title: 'Klizni i harmonika sistemi',
    subtitle: 'PVC i ALU · Staklene ograde · Akcija',
    price: '400 KM',
    badge: 'DOSTUPNO ODMAH',
    badgeColor: 'bg-primary text-dark',
    features: [
      'PVC i ALU klizni sistemi',
      'Staklene ograde po mjeri',
      'Harmonika vrata',
      'Brza dostava / ugradnja',
      'Kvalitetni materijali',
    ],
    olxUrl: 'https://olx.ba/artikal/58954126',
    images: klizniImages,
    highlight: 'Počev od 400 KM',
  },
]

function ProductImageSlider({ images, alt }: { images: string[]; alt: string }) {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-dark group">
      {/* Main image */}
      <Image
        src={images[current]}
        alt={`${alt} - slika ${current + 1}`}
        fill
        style={{ objectFit: 'cover' }}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="transition-opacity duration-500"
        priority={current === 0}
      />

      {/* Hover overlay for arrows */}
      <div className="absolute inset-0 bg-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Arrows – visible on hover */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-dark/70 text-primary p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-dark"
        aria-label="Prethodna slika"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-dark/70 text-primary p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-dark"
        aria-label="Sljedeća slika"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              i === current ? 'bg-primary w-4' : 'bg-white/40'
            }`}
            aria-label={`Slika ${i + 1}`}
          />
        ))}
      </div>

      {/* Image counter */}
      <div className="absolute top-3 right-3 bg-dark/60 text-primary/80 font-jost text-xs px-2 py-1 z-10">
        {current + 1} / {images.length}
      </div>
    </div>
  )
}

function ProductCard({ product, index, isInView }: { product: OLXProduct; index: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.2 + index * 0.15, ease }}
      className="bg-white border border-primary/15 relative overflow-hidden"
    >
      {/* Corner decorations */}
      <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary z-20" aria-hidden="true" />
      <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary z-20" aria-hidden="true" />

      {/* Badge */}
      <span className={`absolute top-4 right-4 z-20 text-xs font-jost font-semibold px-3 py-1 ${product.badgeColor}`}>
        {product.badge}
      </span>

      {/* Image slider */}
      <ProductImageSlider images={product.images} alt={product.title} />

      {/* Content */}
      <div className="p-6 md:p-8">
        <h3 className="font-cormorant font-semibold text-2xl text-dark">{product.title}</h3>
        <p className="font-jost text-xs text-primary uppercase tracking-widest mt-1">{product.subtitle}</p>
        <span className="gold-line my-4" />

        {/* Features */}
        <ul>
          {product.features.map((feat, i) => (
            <li
              key={i}
              className="flex items-center gap-2 font-jost text-sm text-muted py-1.5 border-b border-dashed border-primary/15 last:border-0"
            >
              <span className="text-primary text-xs shrink-0">◆</span>
              {feat}
            </li>
          ))}
        </ul>

        {/* Price */}
        <div className="mt-6 flex items-end gap-3">
          <span className="font-cormorant font-bold text-4xl text-primary">{product.price}</span>
          {product.originalPrice && (
            <span className="line-through text-muted text-sm mb-1">{product.originalPrice}</span>
          )}
        </div>
        <span className="font-jost text-xs text-primary/70 uppercase tracking-wide">{product.highlight}</span>

        {/* CTA */}
        <a
          href={product.olxUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-dark text-primary font-jost font-semibold w-full py-4 uppercase tracking-widest text-sm text-center hover:bg-primary hover:text-dark transition-all duration-300 mt-6"
        >
          Pogledaj na OLX →
        </a>

        <p className="text-center mt-3">
          <a
            href="tel:+38762205542"
            className="font-jost text-sm text-muted hover:text-primary transition-colors"
          >
            Ili pozovite direktno: +387 62 205 542
          </a>
        </p>
      </div>
    </motion.div>
  )
}

export default function ProductsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div ref={ref} className="bg-cream py-20 md:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="font-jost text-xs text-primary uppercase tracking-[0.25em] block"
          >
            TRENUTNA PONUDA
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
            Akcijske cijene – direktno od nas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-jost text-muted text-sm md:text-base mt-4"
          >
            Pogledajte naše trenutno dostupne proizvode i akcije
          </motion.p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="bg-dark/5 border border-primary/20 p-4 text-center font-jost text-xs text-muted mt-8 max-w-4xl mx-auto"
        >
          🔒 Sve navedene cijene su okvirne. Tačna cijena ovisi o mjeri i modelu.
          Kontaktirajte nas za preciznu ponudu bez obaveze.
        </motion.div>
      </div>
    </div>
  )
}
