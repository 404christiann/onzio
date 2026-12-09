import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";

// The matched catch-all segment carries the 404 title; the page then renders (es)/es/not-found.tsx with a 404.
export const metadata: Metadata = { title: getDictionary("es").notFound.title, robots: { index: false } };

export default function CatchAll(): never {
  notFound();
}
