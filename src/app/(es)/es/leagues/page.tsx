import type { Metadata, ResolvingMetadata } from "next";
import { LeaguesPage } from "@/components/leagues-page";
import { getDictionary } from "@/i18n";
import { buildPageMetadata } from "@/i18n/metadata";

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const { title, description } = getDictionary("es").leagues.meta;
  return buildPageMetadata("es", "/leagues", await parent, { title, description });
}

export default function Leagues() {
  return <LeaguesPage locale="es" />;
}
