export function getXenditHeaders() {
  const XENDIT_SECRET_KEY = process.env.XENDIT_SECRET_KEY;
  const XENDIT_SUBACCOUNT_ID = process.env.XENDIT_SUBACCOUNT_ID;

  if (!XENDIT_SECRET_KEY) {
    throw new Error("XENDIT_SECRET_KEY is required");
  }

  const headers: Record<string, string> = {
    "Authorization": `Basic ${Buffer.from(XENDIT_SECRET_KEY + ":").toString("base64")}`,
    "Content-Type": "application/json",
  };

  if (XENDIT_SUBACCOUNT_ID) {
    headers["for-user-id"] = XENDIT_SUBACCOUNT_ID;
  }

  return headers;
}

export function verifyWebhookToken(receivedToken: string | null): boolean {
  const XENDIT_WEBHOOK_TOKEN = process.env.XENDIT_WEBHOOK_TOKEN;
  if (!XENDIT_WEBHOOK_TOKEN) return true;
  return receivedToken === XENDIT_WEBHOOK_TOKEN;
}

export const XENDIT_API_BASE = "https://api.xendit.co";
