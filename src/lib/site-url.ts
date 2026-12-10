export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://onziofutbol.com").replace(/\/$/, "");

export function isProductionDeployment(): boolean {
  return process.env.VERCEL_ENV === "production";
}

/** Rose City FC's own site, which runs on Onzio. The pages link to it as proof. */
export const ROSE_CITY_SITE_URL = "https://rosecityfutbolclub.com";
