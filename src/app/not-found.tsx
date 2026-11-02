import { ArrowIcon } from "@/components/ui/arrow-icon";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p>404</p>
      <h1>Page not found</h1>
      <p>This page isn’t part of the current website.</p>
      <Link href="/">
        Return home <ArrowIcon direction="right" />
      </Link>
    </main>
  );
}
