import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p>404</p>
      <h1>Page not found</h1>
      <p>This page isn’t part of the current website.</p>
      <Link href="/">Return home →</Link>
    </main>
  );
}
