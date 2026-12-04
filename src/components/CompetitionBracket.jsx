import { useEffect, useState } from "react";
import { fetchCompetitionBracket } from "../api/publicApi";
import { phaseLabel } from "../utils/competitionLabels";
import { legsSummary } from "../utils/bracketSummary";
import ShareBracketButton from "./ShareBracketButton";
import "./CompetitionBracket.css";
import PlayerBadge from "./PlayerBadge";

function TieCard({ tie }) {
  return (
    <div className="bracket-tie">
      {tie.players.map((player) => (
        <div
          key={player.id}
          className={`bracket-tie__player${tie.winner_id === player.id ? " bracket-tie__player--winner" : ""}`}
        >
          <span className="bracket-tie__who">
            <PlayerBadge playerId={player.id} name={player.name} size={26} />
            <span className="bracket-tie__name">
              {player.name}
              <span className="bracket-tie__league">{player.league_name}</span>
            </span>
          </span>
          <span className="bracket-tie__goals">{player.goals ?? "-"}</span>
        </div>
      ))}
      <div className="bracket-tie__detail">{legsSummary(tie)}</div>
    </div>
  );
}

export default function CompetitionBracket({ competitionId, competitionName }) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("success"); // success | error
  const [loadedId, setLoadedId] = useState(null);

  useEffect(() => {
    fetchCompetitionBracket(competitionId)
      .then((response) => {
        setData(response);
        setLoadedId(competitionId);
        setStatus("success");
      })
      .catch(() => {
        setLoadedId(competitionId);
        setStatus("error");
      });
  }, [competitionId]);

  const isLoading = loadedId !== competitionId;

  if (isLoading) {
    return <p className="bracket__message">Chargement...</p>;
  }

  if (status === "error") {
    return (
      <p className="bracket__message">Impossible de charger la phase finale.</p>
    );
  }

  const { phases, champion } = data;
  const hasAnyTie = phases.some((phase) => phase.ties.length > 0);

  if (!hasAnyTie) {
    return (
      <p className="bracket__message">
        La phase finale n'a pas encore commencé.
      </p>
    );
  }

  return (
    <>
      <ShareBracketButton
        competitionName={competitionName}
        phases={phases}
        champion={champion}
      />

      {champion && (
        <p className="bracket__champion">Champion : {champion.name}</p>
      )}

      <div className="bracket">
        {phases.map((phase) => (
          <div key={phase.phase} className="bracket__col">
            <h3 className="bracket__title">{phaseLabel(phase.phase)}</h3>

            <div className="bracket__ties">
              {/* Une case par confrontation attendue : celles pas encore
                  creees s'affichent "a venir" a leur place. */}
              {Array.from({ length: phase.expected_ties }, (_, index) => {
                const tie = phase.ties.find((t) => t.position === index + 1);

                return tie ? (
                  <TieCard key={tie.position} tie={tie} />
                ) : (
                  <div
                    key={`pending-${index}`}
                    className="bracket-tie bracket-tie--pending"
                  >
                    À venir
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
