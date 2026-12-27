import { BOOK } from "@/data/book";
import { SITE } from "@/data/site";
import { createPayment, newInvoice, shopReady } from "@/lib/shop";

const back = (request: Request, error: string) =>
  Response.redirect(new URL(`${BOOK.path}?error=${error}#buy`, request.url), 303);

export async function POST(request: Request) {
  if (!shopReady()) return back(request, "closed");

  const form = await request.formData().catch(() => null);
  const field = (name: string) => String(form?.get(name) ?? "").trim();
  const name = field("name");
  const phone = field("phone").replace(/[\s-]/g, "").replace(/^\+?88/, "");
  const email = field("email");

  if (name.length < 2 || name.length > 80 || !/^01[3-9]\d{8}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return back(request, "details");
  }

  const invoice = newInvoice();
  const origin = process.env.NEXT_PUBLIC_SITE_URL ? SITE.url : new URL(request.url).origin;
  try {
    const paymentUrl = await createPayment({
      invoice,
      name,
      phone,
      email,
      callbackUrl: `${origin}${BOOK.path}/success/${invoice}`,
    });
    return Response.redirect(paymentUrl, 303);
  } catch (error) {
    console.error("checkout failed", invoice, error);
    return back(request, "gateway");
  }
}
