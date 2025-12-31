import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookToken } from "@/lib/xendit-client";
import { db } from "@/server/db";
import { orders } from "@/server/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const callbackToken = request.headers.get("x-callback-token");
    if (!verifyWebhookToken(callbackToken)) {
      console.error("[Xendit Webhook] Invalid callback token");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    
    const event = body.event;
    const status = body.status;

    console.log(`[Xendit Webhook] Received webhook:`, {
      event: event,
      status: status,
      id: body.id,
      external_id: body.external_id,
    });

    if (event === "invoice.paid" || status === "PAID") {
      await handleInvoicePaid(body);
    } else if (event === "invoice.expired" || status === "EXPIRED") {
      await handleInvoiceExpired(body);
    } else if (event === "invoice.payment_failed" || status === "FAILED") {
      await handleInvoicePaymentFailed(body);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Xendit Webhook] Error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

async function handleInvoicePaid(invoice: any) {
  try {
    await db.update(orders)
      .set({ 
        status: "paid",
        paidAt: new Date(),
        paymentChannel: invoice.payment_channel,
        paymentMethod: invoice.payment_method,
        updatedAt: new Date(),
      })
      .where(eq(orders.externalId, invoice.external_id));

    console.log(`[Xendit Webhook] Order ${invoice.external_id} marked as PAID`);
  } catch (err) {
    console.error(`[Xendit Webhook] Failed to update paid invoice:`, err);
  }
}

async function handleInvoiceExpired(invoice: any) {
  try {
    await db.update(orders)
      .set({ 
        status: "expired",
        updatedAt: new Date(),
      })
      .where(eq(orders.externalId, invoice.external_id));

    console.log(`[Xendit Webhook] Order ${invoice.external_id} marked as EXPIRED`);
  } catch (err) {
    console.error(`[Xendit Webhook] Failed to update expired invoice:`, err);
  }
}

async function handleInvoicePaymentFailed(invoice: any) {
  try {
    await db.update(orders)
      .set({ 
        status: "failed",
        updatedAt: new Date(),
      })
      .where(eq(orders.externalId, invoice.external_id));

    console.log(`[Xendit Webhook] Order ${invoice.external_id} marked as FAILED`);
  } catch (err) {
    console.error(`[Xendit Webhook] Failed to update failed invoice:`, err);
  }
}
