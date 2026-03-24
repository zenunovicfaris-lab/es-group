import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
})

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Es-Group Sarajevo – PVC i ALU Prozori, Vrata, Klizni Sistemi',
  description:
    'Es-Group Sarajevo – stručnjaci za PVC i ALU prozore, vrata, klizne sisteme, staklene ograde i roletne. Zavidovička 26, Sarajevo. Pozovite: +387 62 205 542',
  keywords:
    'Es-Group Sarajevo, PVC prozori Sarajevo, ALU vrata Sarajevo, klizni sistemi, staklene ograde, roletne, komarnici, stolarija Sarajevo',
  openGraph: {
    title: 'Es-Group – PVC i ALU Stolarija Sarajevo',
    description:
      'Kvalitetna stolarija po mjeri. PVC prozori, ALU vrata, klizni sistemi, staklene ograde.',
    locale: 'bs_BA',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Es-Group',
  description:
    'Proizvodnja i ugradnja PVC i ALU prozora, vrata, kliznih sistema, staklenih ograda i roletni.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Zavidovička 26',
    addressLocality: 'Sarajevo',
    postalCode: '71000',
    addressCountry: 'BA',
  },
  telephone: '+38762205542',
  priceRange: '$$',
  sameAs: ['https://www.instagram.com/esgroupsarajevo'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="bs"
      className={`${cormorant.variable} ${jost.variable} scroll-smooth overflow-x-hidden`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-jost bg-warm-white text-[#1a1a18] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
