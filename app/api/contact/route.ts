import { NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { messages } from "@/server/db/schema";
import { nanoid } from "nanoid";
import { sendEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Semua field harus diisi" }, { status: 400 });
    }

    // Save to database
    await db.insert(messages).values({
      id: nanoid(),
      name,
      email,
      subject,
      message,
    });

    // Send email notification to admin
    try {
      await sendEmail({
        to: "arsyakifahrobi@gmail.com",
        subject: `[Website Contact] ${subject}`,
        html: `
          <h3>Pesan Baru dari Website</h3>
          <p><strong>Nama:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subjek:</strong> ${subject}</p>
          <p><strong>Pesan:</strong></p>
          <p>${message}</p>
        `,
      });
    } catch (emailError) {
      console.error("Failed to send email notification:", emailError);
      // We continue since the data is saved in DB
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
