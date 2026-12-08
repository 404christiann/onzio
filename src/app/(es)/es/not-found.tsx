import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/i18n";

export const metadata: Metadata = { title: getDictionary("es").notFound.title, robots: { index: false } };

export default function NotFound() {
  const dict = getDictionary("es").notFound;
  return (
    <main className="shell">
      <h1>{dict.title}</h1>
      <p>{dict.text}</p>
      <Link href="/es">{dict.backHome}</Link>
    </main>
  );
}
