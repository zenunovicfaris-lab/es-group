'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'

const ease = [0.22, 1, 0.36, 1]

interface FormData {
  name: string
  phone: string
  email: string
  product: string
  message: string
}

const productOptions = [
  'Odaberite proizvod...',
  'PVC prozori',
  'PVC vrata',
  'ALU prozori',
  'ALU vrata',
  'Klizni / harmonika sistem',
  'Staklena ograda',
  'Roletne i komarnici',
  'Ostalo',
]

const contactInfo = [
  {
    label: 'Telefon',
    value: '+387 62 205 542',
    href: 'tel:+38762205542',
    icon: '📞',
  },
  {
    label: 'Adresa',
    value: 'Zavidovička 26\n71000 Sarajevo',
    href: undefined,
    icon: '📍',
  },
  {
    label: 'Instagram',
    value: '@esgroupsarajevo',
    href: 'https://www.instagram.com/esgroupsarajevo',
    icon: '📸',
  },
  {
    label: 'Radno vrijeme',
    value: 'Pon–Pet: 08:00–17:00\nSub: 09:00–14:00',
    href: undefined,
    icon: '🕐',
  },
]

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    product: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return

    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', phone: '', email: '', product: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputBase =
    'border-b border-primary/25 focus:border-primary bg-transparent py-3 w-full outline-none transition-colors font-jost text-sm text-dark placeholder:text-muted/50'

  return (
    <div ref={ref} className="bg-warm-white py-20 md:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16">
          {/* Left – Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease }}
          >
            <h2 className="font-cormorant font-semibold text-dark text-3xl md:text-4xl">
              Zatražite besplatnu ponudu
            </h2>
            <p className="font-jost text-primary text-sm mt-2">
              Odgovaramo u roku od nekoliko sati
            </p>
            <span className="gold-line my-4" />

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label className="font-jost text-xs uppercase tracking-[0.15em] text-muted block mb-2">
                  Ime i prezime *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Vaše ime i prezime"
                  className={inputBase}
                />
              </div>

              <div>
                <label className="font-jost text-xs uppercase tracking-[0.15em] text-muted block mb-2">
                  Broj telefona *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+387 6x xxx xxx"
                  className={inputBase}
                />
              </div>

              <div>
                <label className="font-jost text-xs uppercase tracking-[0.15em] text-muted block mb-2">
                  Email adresa (opcionalno)
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="vas@email.com"
                  className={inputBase}
                />
              </div>

              <div>
                <label className="font-jost text-xs uppercase tracking-[0.15em] text-muted block mb-2">
                  Vrsta proizvoda
                </label>
                <select
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  className={`${inputBase} cursor-pointer`}
                >
                  {productOptions.map((opt) => (
                    <option key={opt} value={opt === productOptions[0] ? '' : opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-jost text-xs uppercase tracking-[0.15em] text-muted block mb-2">
                  Napomena / Poruka (opcionalno)
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Opišite što vam treba..."
                  className="border border-primary/20 focus:border-primary bg-transparent p-4 w-full outline-none transition-colors font-jost text-sm resize-none h-32 text-dark placeholder:text-muted/50"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-dark text-primary font-jost font-semibold w-full py-4 uppercase tracking-widest text-sm hover:bg-primary hover:text-dark transition-all duration-300 mt-6 disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Slanje...
                  </span>
                ) : (
                  'Pošalji upit'
                )}
              </button>

              {status === 'success' && (
                <p className="font-jost text-sm text-green-600 text-center mt-4">
                  ✓ Hvala! Vaš upit je uspješno poslan. Javit ćemo vam se uskoro.
                </p>
              )}
              {status === 'error' && (
                <p className="font-jost text-sm text-red-600 text-center mt-4">
                  Greška pri slanju. Molimo pokušajte ponovo ili nas pozovite direktno.
                </p>
              )}
            </form>
          </motion.div>

          {/* Right – Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease }}
          >
            <h3 className="font-cormorant font-semibold text-dark text-2xl md:text-3xl">
              Kontaktirajte nas direktno
            </h3>
            <span className="gold-line my-4" />

            <div className="mt-8 space-y-6">
              {contactInfo.map((info, i) => (
                <div key={i} className="border-l-2 border-primary pl-5">
                  <span className="font-jost text-xs uppercase tracking-widest text-primary block">
                    {info.icon} {info.label}
                  </span>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="font-cormorant text-xl text-dark hover:text-primary transition-colors block mt-1 whitespace-pre-line"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <span className="font-cormorant text-xl text-dark block mt-1 whitespace-pre-line">
                      {info.value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Google Maps */}
            <div className="mt-8 border border-primary/15 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2875.1!2d18.3892!3d43.8476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4775830c762d03c7%3A0x1d7da9b0d8e21f33!2sZavidovi%C4%8Dka%2026%2C%20Sarajevo!5e0!3m2!1sbs!2sba!4v1699000000000"
                width="100%"
                height="220"
                style={{ border: 0, filter: 'sepia(30%) contrast(1.05)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Es-Group lokacija – Zavidovička 26, Sarajevo"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
