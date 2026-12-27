// Server only: payment gateway, signed download links and the private book file.
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { BOOK } from "@/data/book";

const env = (name: string) => process.env[name]?.trim() || "";

/** Buying stays switched off until the gateway, the secret and the file are all set. */
export function shopReady() {
  return Boolean(
    env("PAYSTATION_MERCHANT_ID") &&
      env("PAYSTATION_PASSWORD") &&
      env("DOWNLOAD_SECRET").length >= 32 &&
      (env("BOOK_FILE_URL") || env("BOOK_FILE_PATH")),
  );
}

const apiBase = () => env("PAYSTATION_BASE_URL") || "https://sandbox.paystation.com.bd";

export const newInvoice = () => `MOY${randomBytes(12).toString("hex").toUpperCase()}`;
export const isInvoice = (value: string) => /^MOY[0-9A-F]{24}$/.test(value);

async function callGateway(path: string, body: Record<string, string>, headers: Record<string, string> = {}) {
  const response = await fetch(`${apiBase()}${path}`, {
    method: "POST",
    headers: { Accept: "application/json", ...headers },
    body: new URLSearchParams(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Gateway answered ${response.status}`);
  return response.json();
}

export async function createPayment(input: {
  invoice: string;
  name: string;
  phone: string;
  email: string;
  callbackUrl: string;
}): Promise<string> {
  const data = await callGateway("/initiate-payment", {
    merchantId: env("PAYSTATION_MERCHANT_ID"),
    password: env("PAYSTATION_PASSWORD"),
    invoice_number: input.invoice,
    currency: "BDT",
    payment_amount: String(BOOK.price),
    pay_with_charge: "0", // the seller pays the gateway fee
    cust_name: input.name,
    cust_phone: input.phone,
    cust_email: input.email,
    callback_url: input.callbackUrl,
    checkout_items: `${BOOK.title} (PDF)`,
  });
  if (String(data.status_code) !== "200" || !data.payment_url) {
    throw new Error(`Gateway refused: ${data.message ?? data.status_code}`);
  }
  return data.payment_url;
}

export type PaymentState = "paid" | "pending" | "unpaid";

/** Asks the gateway itself. Nothing from the browser's redirect is trusted. */
export async function paymentState(invoice: string): Promise<PaymentState> {
  const result = await callGateway(
    "/transaction-status",
    { invoice_number: invoice },
    { merchantId: env("PAYSTATION_MERCHANT_ID") },
  );
  if (String(result.status_code) !== "200" || !result.data) return "unpaid";
  const status = String(result.data.trx_status).trim().toLowerCase();
  if (status === "processing") return "pending";
  return status === "success" && Number(result.data.payment_amount) >= BOOK.price ? "paid" : "unpaid";
}

const sign = (value: string) => createHmac("sha256", env("DOWNLOAD_SECRET")).update(value).digest("base64url");

export function downloadToken(invoice: string, hours = 24) {
  const value = `${invoice}.${Date.now() + hours * 3_600_000}`;
  return `${value}.${sign(value)}`;
}

/** Returns the invoice when the token is genuine and not expired. */
export function readDownloadToken(token: string): string | null {
  const [invoice, expires, signature, extra] = token.split(".");
  if (!invoice || !expires || !signature || extra !== undefined) return null;
  const expected = Buffer.from(sign(`${invoice}.${expires}`));
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return Number(expires) > Date.now() ? invoice : null;
}

/** The book lives outside this repository: private storage in production, a local path while testing. */
export async function bookFile(): Promise<BodyInit> {
  const url = env("BOOK_FILE_URL");
  if (url) {
    const token = env("BOOK_FILE_TOKEN");
    const response = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      cache: "no-store",
    });
    if (!response.ok || !response.body) throw new Error(`Book storage answered ${response.status}`);
    return response.body;
  }
  return new Uint8Array(await readFile(/* turbopackIgnore: true */ env("BOOK_FILE_PATH")));
}
