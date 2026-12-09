import { RoseCityProof } from "@/components/rose-city-proof";
import { SitePage } from "@/components/site-page";
import { TeamsClose } from "@/components/teams/close";
import { TeamsHero } from "@/components/teams/hero";
import { LeaguesLink } from "@/components/teams/leagues-link";
import { MatchDay } from "@/components/teams/match-day";
import { ScorePosting } from "@/components/teams/score-posting";
import { TeamSite } from "@/components/teams/team-site";
import { getDictionary, type Locale } from "@/i18n";

/**
 * /teams and /es/teams. Section order follows the plan (4.2): hero, team site,
 * match-day pages, easy score posting, Rose City proof, a link to leagues, and
 * the close. All copy comes from dictionary.teams.
 */
export function TeamsPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.teams;

  return (
    <SitePage locale={locale} path="/teams" contactHref="#contact">
      <TeamsHero copy={copy.hero} />
      <TeamSite copy={copy.teamSite} />
      <MatchDay copy={copy.matchDay} />
      <ScorePosting copy={copy.scorePosting} tourLabels={dict.adminTour} />
      <RoseCityProof copy={copy.proof} opensInNewTab={dict.footer.opensInNewTab} />
      <LeaguesLink locale={locale} copy={copy.leagues} />
      <TeamsClose locale={locale} copy={copy.close} />
    </SitePage>
  );
}
