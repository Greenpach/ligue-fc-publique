import ShareImageButton from "./ShareImageButton";
import ShareCardFrame from "./ShareCardFrame";
import { buildShareFileName } from "../utils/shareFileName";
import { formatLongDate } from "../utils/date";
import { CHAMPIONS_COLOR, phaseLabel } from "../utils/competitionLabels";
import { legsSummary } from "../utils/bracketSummary";

// Une confrontation dans l'image : les deux joueurs (le mieux classe
// d'abord) avec leur total, le vainqueur en vert, puis la ligne de detail
// (aller, retour, match decisif, tirs au but).
function ShareTie({ tie }) {
  return (
    <div
      className={`share-bracket__tie${tie.decided ? " share-bracket__tie--decided" : ""}`}
    >
      {tie.players.map((player) => {
        const isWinner = tie.winner_id === player.id;
        const stateClass = tie.decided
          ? isWinner
            ? " share-bracket__player--winner"
            : " share-bracket__player--loser"
          : "";

        return (
          <div key={player.id} className={`share-bracket__player${stateClass}`}>
            <span className="share-bracket__player-name">
              {isWinner && "✓ "}
              {player.name}
            </span>
            <span className="share-bracket__goals">{player.goals ?? "-"}</span>
          </div>
        );
      })}
      <p className="share-bracket__detail">{legsSummary(tie)}</p>
    </div>
  );
}

// Partage du tableau de la phase finale de la Ligue des Champions. Les
// phases sans aucune confrontation creee (tours encore lointains) sont
// omises pour ne pas remplir l'image de cases vides.
export default function ShareBracketButton({
  competitionName,
  phases,
  champion,
}) {
  const visiblePhases = phases.filter((phase) => phase.ties.length > 0);

  return (
    <ShareImageButton
      label="Partager la phase finale"
      fileName={buildShareFileName("phase-finale-ldc", competitionName)}
      title={`Phase finale Ligue des Champions ${competitionName}`}
    >
      <ShareCardFrame
        leagueName="Ligue des Champions"
        divisionName={competitionName}
        subtitle="Phase finale"
        dateLabel={formatLongDate(new Date())}
        badgeColor={CHAMPIONS_COLOR}
      >
        {champion && (
          <p className="share-bracket__champion">Champion : {champion.name}</p>
        )}

        {visiblePhases.map((phase) => (
          <div key={phase.phase}>
            <h3 className="share-bracket__phase">{phaseLabel(phase.phase)}</h3>

            <div
              className={`share-bracket__ties${phase.expected_ties === 1 ? " share-bracket__ties--single" : ""}`}
            >
              {/* Une case par confrontation attendue : celles pas encore
                  creees sont marquees "a determiner" a leur place. */}
              {Array.from({ length: phase.expected_ties }, (_, index) => {
                const tie = phase.ties.find((t) => t.position === index + 1);

                return tie ? (
                  <ShareTie key={tie.position} tie={tie} />
                ) : (
                  <div
                    key={`pending-${index}`}
                    className="share-bracket__tie share-bracket__tie--pending"
                  >
                    À déterminer
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </ShareCardFrame>
    </ShareImageButton>
  );
}
