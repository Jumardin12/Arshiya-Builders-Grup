import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/server/db'
import { bookings } from '@/server/db/schema'
import { nanoid } from 'nanoid'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { 
      serviceId, 
      customerName, 
      customerEmail, 
      customerPhone, 
      address, 
      description 
    } = body

    if (!customerName || !customerEmail || !customerPhone || !address || !description) {
      return NextResponse.json(
        { error: 'Semua field wajib diisi' },
        { status: 400 }
      )
    }

    const [newBooking] = await db.insert(bookings).values({
      id: nanoid(),
      serviceId,
      customerName,
      customerEmail,
      customerPhone,
      address,
      description,
      status: 'pending',
    }).returning()

    return NextResponse.json(newBooking, { status: 201 })
  } catch (error) {
    console.error('Booking error:', error)
    return NextResponse.json(
      { error: 'Gagal membuat pesanan' },
      { status: 500 }
    )
  }
}
