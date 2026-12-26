import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>Page not found</h1>
      <p>The page you are looking for has moved or does not exist.</p>
      <Link href="/">Back to home</Link>
    </div>
  );
}
