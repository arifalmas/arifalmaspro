import Link from "next/link";

export function SectionEnd({ text }: { text: string }) {
  return (
    <div className="we-end">
      <p>{text}</p>
      <Link href="/contact">Let&apos;s Talk ➔</Link>
    </div>
  );
}
