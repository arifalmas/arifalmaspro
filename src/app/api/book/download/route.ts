import { bookFile, paymentState, readDownloadToken, shopReady } from "@/lib/shop";

const deny = (message: string, status: number) => new Response(message, { status });

export async function GET(request: Request) {
  if (!shopReady()) return deny("The book shop is not open yet.", 503);

  const invoice = readDownloadToken(new URL(request.url).searchParams.get("token") ?? "");
  if (!invoice) return deny("This download link is invalid or has expired. Open your payment success page again.", 403);

  try {
    // Checked again here, so a refunded payment stops working.
    if ((await paymentState(invoice)) !== "paid") return deny("No completed payment was found.", 403);
    return new Response(await bookFile(), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="The Making of You.pdf"',
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("download failed", invoice, error);
    return deny("The file could not be fetched. Please try again in a minute.", 502);
  }
}
