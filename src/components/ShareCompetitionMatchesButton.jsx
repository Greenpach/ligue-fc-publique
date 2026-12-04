import ShareImageButton from "./ShareImageButton";
import ShareCardFrame from "./ShareCardFrame";
import ShareMatchList from "./ShareMatchList";
import { buildShareFileName } from "../utils/shareFileName";
import { formatLongDate, toApiDateString } from "../utils/date";
import { CHAMPIONS_COLOR, roundTitle } from "../utils/competitionLabels";

// Partage des matchs du jour d'un tour de Ligue des Champions (accueil),
// sur le meme modele que les matchs du jour d'une division.
export default function ShareCompetitionMatchesButton({
  competition,
  round,
  selectedDate,
}) {
  const title = roundTitle(round);

  return (
    <ShareImageButton
      compact
      label="Partager"
      fileName={buildShareFileName(
        "matchs-ldc",
        competition.name,
        title,
        toApiDateString(selectedDate),
      )}
      title={`Ligue des Champions ${competition.name} · ${title}`}
    >
      <ShareCardFrame
        leagueName="Ligue des Champions"
        divisionName={competition.name}
        subtitle={`Matchs du jour · ${title}`}
        dateLabel={formatLongDate(selectedDate)}
        badgeColor={CHAMPIONS_COLOR}
      >
        <ShareMatchList matches={round.matches} accentColor={CHAMPIONS_COLOR} />
      </ShareCardFrame>
    </ShareImageButton>
  );
}
