import { notFound } from "next/navigation";

// Unmatched URLs under the English root layout render (en)/not-found.tsx with a 404.
export default function CatchAll(): never {
  notFound();
}
