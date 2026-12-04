import ShareCardFrame from "./ShareCardFrame";
import ShareMatchList from "./ShareMatchList";
import { leagueColor } from "../utils/leagueColor";
import { formatLongDate } from "../utils/date";

export default function ShareMatchesCard({
  league,
  division,
  round,
  matches,
  selectedDate,
}) {
  return (
    <ShareCardFrame
      leagueId={league.id}
      leagueName={league.name}
      divisionName={division.name}
      subtitle={`Matchs du jour · Journée ${round}`}
      dateLabel={formatLongDate(selectedDate)}
    >
      <ShareMatchList matches={matches} accentColor={leagueColor(league.id)} />
    </ShareCardFrame>
  );
}
