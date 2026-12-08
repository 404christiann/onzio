import { notFound } from "next/navigation";

// Unmatched URLs under /es render (es)/es/not-found.tsx with a 404.
export default function CatchAll(): never {
  notFound();
}
