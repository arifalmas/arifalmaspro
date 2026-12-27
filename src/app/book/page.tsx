import { BOOK } from "@/data/book";
import { pageMetadata } from "@/lib/seo";
import { shopReady } from "@/lib/shop";
import "@/styles/book.css";
import Image from "next/image";
import Link from "next/link";

const title = `${BOOK.title} · PDF ebook by Arif Almas`;

export const metadata = pageMetadata({ title, description: BOOK.description, path: BOOK.path });

// The page depends on server settings and the error query, so it renders per request.
export const dynamic = "force-dynamic";

const ERRORS: Record<string, string> = {
  details: "Please check your name, an 11 digit mobile number and your email.",
  gateway: "The payment page could not be opened. Please try again shortly.",
  closed: "Buying is not open yet.",
};

export default async function BookPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const open = shopReady();

  return (
    <div className="pg-book">
      <section className="bk-hero">
        <div>
          <p className="bk-kick">A FIELD GUIDE FOR AGES 18 TO 25</p>
          <h1>
            The Making of <em>You</em>
          </h1>
          <p className="bk-tag">{BOOK.tagline}</p>
          <p>{BOOK.description}</p>
          <p className="bk-price">
            ৳{BOOK.price} <span>{BOOK.pages} page PDF</span>
          </p>
          <div className="bk-actions">
            <a className="bk-btn" href="#buy">
              Buy the book
            </a>
            <a className="bk-btn ghost" href="/book-sample.pdf">
              Read a free sample
            </a>
          </div>
        </div>
        <Image src="/images/book-cover.jpg" alt={`Cover of ${BOOK.title}`} width={827} height={1169} priority />
      </section>

      <section>
        <h2>What is inside</h2>
        <ul className="bk-list">
          {BOOK.inside.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="buy" className="bk-buy">
        <h2>Get your copy</h2>
        {error && ERRORS[error] && (
          <p className="bk-error" role="alert">
            {ERRORS[error]}
          </p>
        )}
        {open ? (
          <form action="/api/book/checkout" method="post">
            <label>
              Name
              <input name="name" autoComplete="name" required minLength={2} maxLength={80} />
            </label>
            <label>
              Mobile number
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <button className="bk-btn" type="submit">
              Pay ৳{BOOK.price}
            </button>
            <p className="bk-small">
              By paying you accept the <Link href="/terms">terms</Link>, <Link href="/privacy">privacy policy</Link>,{" "}
              <Link href="/refund-policy">refund policy</Link> and <Link href="/delivery-policy">delivery policy</Link>.
            </p>
          </form>
        ) : (
          <p>Online payment opens soon. The free sample is ready to read now.</p>
        )}
      </section>
    </div>
  );
}
