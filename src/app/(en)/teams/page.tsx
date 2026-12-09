import type { Metadata, ResolvingMetadata } from "next";
import { TeamsPage } from "@/components/teams-page";
import { getDictionary } from "@/i18n";
import { buildPageMetadata } from "@/i18n/metadata";

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const { title, description } = getDictionary("en").teams.meta;
  return buildPageMetadata("en", "/teams", await parent, { title, description });
}

export default function Teams() {
  return <TeamsPage locale="en" />;
}
