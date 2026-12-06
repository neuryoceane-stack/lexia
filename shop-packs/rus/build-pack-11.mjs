/**
 * Pack 11 — Sport & loisirs (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "спорт", definition: "activité physique pratiquée selon des règles (m.)", type: "" },
  { terme: "тренировка", definition: "séance où l'on s'entraîne (f.)", type: "" },
  { terme: "тренер", definition: "entraîneur (m.)", type: "" },
  { terme: "спортсмен", definition: "personne qui dispute des compétitions (m.)", type: "" },
  { terme: "команда", definition: "équipe ; le mot désigne aussi un ordre donné (f.)", type: "" },
  { terme: "соперник", definition: "adversaire (m.)", type: "" },
  { terme: "матч", definition: "rencontre entre deux équipes (m.)", type: "" },
  { terme: "игра", definition: "partie, jeu (f.)", type: "" },
  { terme: "счет", definition: "score d'un match ; le même mot désigne une facture (m.)", type: "" },
  { terme: "гол", definition: "but marqué avec un ballon (m.)", type: "" },
  { terme: "мяч", definition: "ballon (m.)", type: "" },
  { terme: "ворота", definition: "cages d'un but (plur.)", type: "" },
  { terme: "поле", definition: "terrain où se joue une rencontre (n.)", type: "" },
  { terme: "стадион", definition: "stade (m.)", type: "" },
  { terme: "болельщик", definition: "supporteur (m.)", type: "" },
  { terme: "арбитр", definition: "arbitre (m.)", type: "" },
  { terme: "свисток", definition: "sifflet (m.)", type: "" },
  { terme: "тайм", definition: "période d'un match (m.)", type: "" },
  { terme: "ничья", definition: "résultat nul, sans vainqueur (f.)", type: "" },
  { terme: "победа", definition: "victoire (f.)", type: "" },
  { terme: "поражение", definition: "défaite (n.)", type: "" },
  { terme: "чемпион", definition: "champion (m.)", type: "" },
  { terme: "турнир", definition: "tournoi (m.)", type: "" },
  { terme: "медаль", definition: "médaille (f.)", type: "" },
  { terme: "кубок", definition: "coupe remise au vainqueur (m.)", type: "" },
  { terme: "рекорд", definition: "meilleure performance établie (m.)", type: "" },
  { terme: "финал", definition: "dernière manche d'une compétition (m.)", type: "" },
  { terme: "разминка", definition: "échauffement avant l'effort (f.)", type: "" },
  { terme: "скорость", definition: "vitesse d'un déplacement (f.)", type: "" },
  { terme: "дистанция", definition: "distance à parcourir (f.)", type: "" },
  { terme: "финиш", definition: "arrivée d'une course (m.)", type: "" },
  { terme: "старт", definition: "départ d'une course (m.)", type: "" },
  { terme: "бег", definition: "course à pied (m.)", type: "" },
  { terme: "прыжок", definition: "saut (m.)", type: "" },
  { terme: "удар", definition: "frappe ou tir (m.)", type: "" },
  { terme: "пас", definition: "passe envoyée à un coéquipier (m.)", type: "" },
  { terme: "защита", definition: "défense d'une équipe (f.)", type: "" },
  { terme: "нападение", definition: "attaque d'une équipe (n.)", type: "" },
  { terme: "вратарь", definition: "gardien de but (m.)", type: "" },
  { terme: "игрок", definition: "joueur (m.)", type: "" },
  { terme: "замена", definition: "joueur qui entre à la place d'un autre (f.)", type: "" },
  { terme: "форма", definition: "tenue de sport ; le mot désigne aussi une forme (f.)", type: "" },
  { terme: "кроссовки", definition: "chaussures de sport (m., au pluriel)", type: "" },
  { terme: "бассейн", definition: "piscine (m.)", type: "" },
  { terme: "велосипед", definition: "vélo (m.)", type: "" },
  { terme: "лыжи", definition: "skis (f., au pluriel)", type: "" },
  { terme: "соревнование", definition: "compétition (n.)", type: "" },
  { terme: "отдых", definition: "temps où l'on se repose (m.)", type: "" },
  { terme: "хобби", definition: "activité pratiquée pour le plaisir (n.)", type: "" },
  { terme: "прогулка", definition: "promenade (f.)", type: "" },
  { terme: "поход", definition: "randonnée (m.)", type: "" },
  { terme: "палатка", definition: "tente (f.)", type: "" },
  { terme: "баня", definition: "bain de vapeur (f.)", type: "" },
  { terme: "сетка", definition: "filet (f.)", type: "" },
  { terme: "ракетка", definition: "raquette (f.)", type: "" },
  { terme: "фол", definition: "faute sifflée par l'arbitre (m.)", type: "" },
  { terme: "допинг", definition: "dopage (m.)", type: "" },
  { terme: "пьедестал", definition: "podium (m.)", type: "" },
  { terme: "инвентарь", definition: "matériel utilisé pour une activité (m.)", type: "" },
  { terme: "зал", definition: "salle de sport (m.)", type: "" },
  { terme: "очко", definition: "point marqué (n.)", type: "" },
  { terme: "капитан", definition: "capitaine d'une équipe (m.)", type: "" },
  { terme: "трибуна", definition: "gradins où s'assoit le public (f.)", type: "" },
  { terme: "приз", definition: "récompense remise au vainqueur (m.)", type: "" },
  { terme: "шахматы", definition: "jeu d'échecs (plur.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "играть", definition: "jouer une partie (perf. : сыграть) ; aussi un rôle ou d'un instrument", type: "" },
  { terme: "тренироваться", definition: "s'entraîner (perf. : натренироваться)", type: "" },
  { terme: "побеждать", definition: "gagner une rencontre (perf. : победить)", type: "" },
  { terme: "проигрывать", definition: "perdre une partie (perf. : проиграть)", type: "" },
  { terme: "бежать", definition: "courir dans une direction (perf. : побежать) ; l'habitude se dit бегать", type: "" },
  { terme: "прыгать", definition: "sauter (perf. : прыгнуть)", type: "" },
  { terme: "бросать", definition: "lancer (perf. : бросить)", type: "" },
  { terme: "бить", definition: "frapper (perf. : ударить)", type: "" },
  { terme: "атаковать", definition: "attaquer (même forme au perfectif)", type: "" },
  { terme: "отдыхать", definition: "se reposer (perf. : отдохнуть)", type: "" },
  { terme: "гулять", definition: "se promener (perf. : погулять)", type: "" },
  { terme: "плавать", definition: "nager de façon habituelle (durée : поплавать) ; un trajet se dit плыть", type: "" },
  { terme: "кататься", definition: "glisser, à vélo, à ski ou à patin (perf. : покататься)", type: "" },
  { terme: "разминаться", definition: "s'échauffer avant l'effort (perf. : размяться)", type: "" },
  { terme: "поддерживать", definition: "soutenir une équipe ou quelqu'un (perf. : поддержать)", type: "" },
  // —— 20 expressions ——
  { terme: "дать фору", definition: "accorder une avance à quelqu'un", type: "expression" },
  { terme: "второе дыхание", definition: "regain d'énergie au milieu de l'effort", type: "expression" },
  { terme: "изо всех сил", definition: "en donnant toute son énergie", type: "expression" },
  { terme: "через силу", definition: "en forçant, au-delà de ce que l'on peut vraiment", type: "expression" },
  { terme: "не ударить в грязь лицом", definition: "ne pas se couvrir de honte", type: "expression" },
  { terme: "опустить руки", definition: "baisser les bras et renoncer", type: "expression" },
  { terme: "пасть духом", definition: "perdre courage", type: "expression" },
  { terme: "воспрянуть духом", definition: "reprendre courage", type: "expression" },
  { terme: "в поте лица", definition: "à force de travail pénible (litt. à la sueur du visage)", type: "expression" },
  { terme: "убить двух зайцев", definition: "obtenir deux résultats d'un seul geste (litt. tuer deux lièvres)", type: "expression" },
  { terme: "козырь в рукаве", definition: "un avantage gardé secret (litt. un atout dans la manche)", type: "expression" },
  { terme: "раскрыть карты", definition: "dévoiler enfin ses intentions (litt. abattre ses cartes)", type: "expression" },
  { terme: "ставить на карту", definition: "risquer beaucoup pour un enjeu (litt. miser)", type: "expression" },
  { terme: "пан или пропал", definition: "tout gagner ou tout perdre", type: "expression" },
  { terme: "кто не рискует, тот не пьет шампанского", definition: "qui ne prend aucun risque n'obtient rien", type: "expression" },
  { terme: "почивать на лаврах", definition: "se reposer sur un succès passé au lieu de continuer", type: "expression" },
  { terme: "держать удар", definition: "encaisser une difficulté sans fléchir", type: "expression" },
  { terme: "выйти на финишную прямую", definition: "aborder la dernière étape d'un effort", type: "expression" },
  { terme: "сойти с дистанции", definition: "abandonner avant la fin", type: "expression" },
  { terme: "сложить оружие", definition: "renoncer à la lutte (litt. déposer les armes)", type: "expression" },
];

function validate(data) {
  if (data.length !== 100) throw new Error(`Expected 100 rows, got ${data.length}`);
  const terms = new Set();
  for (const row of data) {
    if (!row.terme?.trim() || !row.definition?.trim()) throw new Error(`Empty: ${JSON.stringify(row)}`);
    const key = row.terme.trim().toLowerCase();
    if (terms.has(key)) throw new Error(`Duplicate: ${row.terme}`);
    terms.add(key);
  }
  const words = data.filter((r) => r.type !== "expression").length;
  const expressions = data.filter((r) => r.type === "expression").length;
  if (words !== 80 || expressions !== 20) throw new Error(`words=${words} expressions=${expressions}`);
}

validate(rows);
const ws = XLSX.utils.json_to_sheet(rows, { header: ["terme", "definition", "type"] });
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
XLSX.writeFile(wb, join(__dirname, "pack-11-sport-loisirs.xlsx"));
