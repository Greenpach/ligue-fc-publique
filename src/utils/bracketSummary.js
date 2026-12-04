// Ligne de detail d'une confrontation de phase finale, partagee par le
// tableau du site et l'image de partage : les deux affichent donc
// toujours exactement le meme texte.

// 3 = match decisif : joue seulement si le total aller + retour est a
// egalite (sur FC Mobile chaque match se termine seul).
const LEG_LABELS = { 1: "Aller", 2: "Retour", 3: "Match décisif" };

// Les deux nombres d'un match, dans l'ordre des joueurs de la carte
// (le mieux classe d'abord) : au retour c'est l'autre joueur qui recoit,
// donc on croise les chiffres pour ne jamais afficher un score a l'envers.
function orient(match, firstPlayerId, home, away) {
  return match.home_player.id === firstPlayerId ? [home, away] : [away, home];
}

// Ligne de detail : "Aller 2-1 · Retour 1-2 · Match décisif 1-1 · tab 4-3".
export function legsSummary(tie) {
  const firstId = tie.players[0].id;

  const parts = tie.legs.map((leg) => {
    const label = LEG_LABELS[leg.leg];
    const isPlayed = leg.status === "validated" || leg.status === "forfeit";

    if (!isPlayed) {
      return label ? `${label} à venir` : "À venir";
    }

    const [a, b] = orient(leg, firstId, leg.home_score, leg.away_score);
    const score = `${a}-${b}${leg.status === "forfeit" ? " (forfait)" : ""}`;

    return label ? `${label} ${score}` : score;
  });

  const shootout = tie.legs.find(
    (leg) => leg.home_penalties != null && leg.away_penalties != null,
  );

  if (shootout) {
    const [a, b] = orient(
      shootout,
      firstId,
      shootout.home_penalties,
      shootout.away_penalties,
    );
    parts.push(`tab ${a}-${b}`);
  }

  return parts.join(" · ");
}
