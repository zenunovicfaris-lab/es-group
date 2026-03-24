import { NextRequest, NextResponse } from 'next/server'

interface ContactBody {
  name: string
  phone: string
  email?: string
  product?: string
  message?: string
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as ContactBody
  const { name, phone, email, product, message } = body

  if (!name || !phone) {
    return NextResponse.json(
      { error: 'Ime i broj telefona su obavezni.' },
      { status: 400 }
    )
  }

  // TODO: Dodati Nodemailer/Resend za slanje emaila
  console.log('📩 Novi upit od:', name, { phone, email, product, message })

  return NextResponse.json({ ok: true })
}
