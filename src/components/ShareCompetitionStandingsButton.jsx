import ShareImageButton from "./ShareImageButton";
import ShareCardFrame from "./ShareCardFrame";
import { buildShareFileName } from "../utils/shareFileName";
import { formatLongDate } from "../utils/date";
import { CHAMPIONS_COLOR } from "../utils/competitionLabels";

// Partage du classement de la phase de ligue de la Ligue des Champions.
// Meme mecanique que le classement d'une division, avec la ligue de
// chaque joueur et la zone de qualification pour la phase finale.
export default function ShareCompetitionStandingsButton({
  competitionName,
  standings,
  qualificationSize,
}) {
  return (
    <ShareImageButton
      label="Partager le classement"
      fileName={buildShareFileName("classement-ldc", competitionName)}
      title={`Classement Ligue des Champions ${competitionName}`}
    >
      <ShareCardFrame
        leagueName="Ligue des Champions"
        divisionName={competitionName}
        subtitle="Phase de ligue · Classement"
        dateLabel={formatLongDate(new Date())}
        badgeColor={CHAMPIONS_COLOR}
      >
        <div className="share-table share-table--competition">
          <div className="share-table__row share-table__row--head">
            <span>#</span>
            <span className="share-table__name">JOUEUR</span>
            <span>MJ</span>
            <span>V</span>
            <span>N</span>
            <span>D</span>
            <span>DIFF</span>
            <span>PTS</span>
          </div>

          {standings.map((row) => {
            const zone = row.in_qualification_zone ? "promotion" : null;

            return (
              <div
                key={row.player_id}
                className={`share-table__row${zone ? ` share-table__row--${zone}` : ""}`}
              >
                <span
                  className={`share-table__rank${zone ? ` share-table__rank--${zone}` : ""}`}
                >
                  {row.rank}
                  {row.ex_aequo && "="}
                </span>
                <span className="share-table__name-block">
                  <span className="share-table__name">{row.player_name}</span>
                  <span className="share-table__league">{row.league_name}</span>
                </span>
                <span>{row.mj}</span>
                <span>{row.v}</span>
                <span>{row.n}</span>
                <span>{row.d}</span>
                <span>{row.diff > 0 ? `+${row.diff}` : row.diff}</span>
                <span className="share-table__points">{row.points}</span>
              </div>
            );
          })}
        </div>

        <div className="share-legend">
          <span className="share-legend__item">
            <span className="share-legend__swatch share-legend__swatch--promotion" />
            Qualifié pour la phase finale (top {qualificationSize})
          </span>
          {standings.some((row) => row.ex_aequo) && (
            <span className="share-legend__item">= ex æquo</span>
          )}
        </div>

        <p className="share-tiebreak">
          Départage : points, différence de buts, buts marqués, buts marqués à
          l'extérieur, victoires, victoires à l'extérieur.
        </p>
      </ShareCardFrame>
    </ShareImageButton>
  );
}
