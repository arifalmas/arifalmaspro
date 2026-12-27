import { BOOK } from "@/data/book";
import { SITE } from "@/data/site";
import { downloadToken, isInvoice, paymentState, shopReady, type PaymentState } from "@/lib/shop";
import "@/styles/book.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Your book", robots: { index: false, follow: false } };

export default async function SuccessPage({ params }: { params: Promise<{ invoice: string }> }) {
  const { invoice } = await params;
  if (!isInvoice(invoice)) notFound();

  let state: PaymentState | "error" = "error";
  if (shopReady()) {
    try {
      state = await paymentState(invoice);
    } catch (error) {
      console.error("status check failed", invoice, error);
    }
  }

  return (
    <div className="pg-book narrow">
      {state === "paid" ? (
        <>
          <h1>Payment received. The book is yours.</h1>
          <p>The download link works for 24 hours. Keep this page address: opening it again gives you a fresh link.</p>
          <a className="bk-btn" href={`/api/book/download?token=${downloadToken(invoice)}`}>
            Download PDF
          </a>
        </>
      ) : (
        <>
          <h1>{state === "unpaid" ? "Payment not completed." : "We are still confirming your payment."}</h1>
          <p>
            {state === "unpaid"
              ? "No completed payment was found for this order."
              : "Refresh this page in a minute."}{" "}
            If money left your account, email {SITE.email} with the invoice number below.
          </p>
          <Link className="bk-btn" href={`${BOOK.path}#buy`}>
            Back to the book
          </Link>
        </>
      )}
      <p className="bk-small">Invoice: {invoice}</p>
    </div>
  );
}
