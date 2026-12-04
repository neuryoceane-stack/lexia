/**
 * Pack 6 — Société & débats (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "общество", definition: "ensemble des gens qui vivent sous des règles communes (n.)", type: "" },
  { terme: "гражданин", definition: "citoyen ; au féminin, гражданка (m.)", type: "" },
  { terme: "гражданство", definition: "lien juridique avec un État, nationalité (n.)", type: "" },
  { terme: "право", definition: "ce qu'une personne est fondée à faire ou à recevoir (n.)", type: "" },
  { terme: "закон", definition: "règle votée qui s'impose à tous (m.)", type: "" },
  { terme: "конституция", definition: "texte qui organise les pouvoirs d'un État (f.)", type: "" },
  { terme: "справедливость", definition: "caractère de ce qui est juste (f.)", type: "" },
  { terme: "равенство", definition: "fait de reconnaître les mêmes droits à chacun (n.)", type: "" },
  { terme: "свобода", definition: "possibilité d'agir sans contrainte abusive (f.)", type: "" },
  { terme: "выборы", definition: "scrutin pour désigner des élus (m., au pluriel)", type: "" },
  { terme: "избиратель", definition: "personne qui a le droit de voter (m.)", type: "" },
  { terme: "кандидат", definition: "personne qui se présente à une élection (m.)", type: "" },
  { terme: "голос", definition: "suffrage donné à un candidat ; aussi la voix parlée (m.)", type: "" },
  { terme: "голосование", definition: "action de voter (n.)", type: "" },
  { terme: "бюллетень", definition: "papier glissé dans l'urne (m.)", type: "" },
  { terme: "урна", definition: "urne électorale (f.)", type: "" },
  { terme: "партия", definition: "organisation qui porte un projet politique (f.)", type: "" },
  { terme: "власть", definition: "pouvoir de diriger la vie publique (f.)", type: "" },
  { terme: "правительство", definition: "équipe qui dirige l'État au quotidien (n.)", type: "" },
  { terme: "президент", definition: "chef de l'État dans une république (m.)", type: "" },
  { terme: "министр", definition: "membre du gouvernement chargé d'un domaine (m.)", type: "" },
  { terme: "депутат", definition: "élu qui siège dans une assemblée (m.)", type: "" },
  { terme: "парламент", definition: "assemblée qui vote les lois (m.)", type: "" },
  { terme: "демократия", definition: "régime où les citoyens choisissent leurs dirigeants (f.)", type: "" },
  { terme: "большинство", definition: "camp le plus nombreux dans un vote (n.)", type: "" },
  { terme: "оппозиция", definition: "forces politiques qui ne gouvernent pas (f.)", type: "" },
  { terme: "реформа", definition: "changement voulu d'une règle ou d'une institution (f.)", type: "" },
  { terme: "протест", definition: "désaccord exprimé en public (m.)", type: "" },
  { terme: "митинг", definition: "rassemblement public, et non une réunion de bureau (m.)", type: "" },
  { terme: "демонстрация", definition: "défilé organisé pour défendre une cause (f.)", type: "" },
  { terme: "петиция", definition: "texte que beaucoup signent pour demander quelque chose (f.)", type: "" },
  { terme: "мнение", definition: "avis personnel sur une question publique (n.)", type: "" },
  { terme: "спор", definition: "échange où les avis s'opposent (m.)", type: "" },
  { terme: "аргумент", definition: "raison avancée pour convaincre (m.)", type: "" },
  { terme: "позиция", definition: "point de vue que l'on tient dans un débat (f.)", type: "" },
  { terme: "согласие", definition: "fait d'accepter ensemble une même solution (n.)", type: "" },
  { terme: "конфликт", definition: "heurt qui dure entre des personnes ou des groupes (m.)", type: "" },
  { terme: "компромисс", definition: "accord obtenu parce que chacun a cédé un peu (m.)", type: "" },
  { terme: "диалог", definition: "échange où les deux camps s'écoutent (m.)", type: "" },
  { terme: "цензура", definition: "contrôle qui interdit une parole ou un écrit (f.)", type: "" },
  { terme: "дискриминация", definition: "traitement inégal infligé à cause de ce que l'on est (f.)", type: "" },
  { terme: "терпимость", definition: "capacité à admettre des façons de vivre différentes (f.)", type: "" },
  { terme: "уважение", definition: "égard porté à une personne (n.)", type: "" },
  { terme: "достоинство", definition: "valeur propre d'une personne, qui appelle le respect (n.)", type: "" },
  { terme: "суд", definition: "tribunal (m.)", type: "" },
  { terme: "судья", definition: "personne qui tranche un litige (m. ou f.)", type: "" },
  { terme: "адвокат", definition: "personne qui défend quelqu'un devant la justice (m.)", type: "" },
  { terme: "приговор", definition: "décision prononcée par un tribunal (m.)", type: "" },
  { terme: "штраф", definition: "somme à payer après une infraction (m.)", type: "" },
  { terme: "жалоба", definition: "plainte déposée auprès d'une autorité (f.)", type: "" },
  { terme: "полиция", definition: "service public chargé de l'ordre (f.)", type: "" },
  { terme: "свидетель", definition: "personne qui a vu les faits et peut les rapporter (m.)", type: "" },
  { terme: "доказательство", definition: "élément qui permet d'établir un fait (n.)", type: "" },
  { terme: "преступление", definition: "acte grave puni par la loi (n.)", type: "" },
  { terme: "жертва", definition: "personne qui subit un dommage (f.)", type: "" },
  { terme: "народ", definition: "peuple (m.)", type: "" },
  { terme: "население", definition: "habitants d'un lieu, pris dans leur ensemble (n.)", type: "" },
  { terme: "поколение", definition: "gens nés à la même époque (n.)", type: "" },
  { terme: "обычай", definition: "pratique transmise dans un groupe (m.)", type: "" },
  { terme: "предрассудок", definition: "idée reçue, adoptée sans examen (m.)", type: "" },
  { terme: "стереотип", definition: "image simplifiée collée à tout un groupe (m.)", type: "" },
  { terme: "опрос", definition: "questions posées à beaucoup de gens pour connaître leur avis (m.)", type: "" },
  { terme: "профсоюз", definition: "organisation qui défend les salariés (m.)", type: "" },
  { terme: "волонтер", definition: "personne qui donne de son temps sans salaire (m.)", type: "" },
  { terme: "пенсия", definition: "revenu versé après la vie professionnelle (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "голосовать", definition: "voter (perf. : проголосовать)", type: "" },
  { terme: "избирать", definition: "élire quelqu'un (perf. : избрать)", type: "" },
  { terme: "протестовать", definition: "dire publiquement son désaccord (début : запротестовать)", type: "" },
  { terme: "защищать", definition: "défendre une personne ou un droit (perf. : защитить)", type: "" },
  { terme: "обвинять", definition: "accuser quelqu'un (perf. : обвинить)", type: "" },
  { terme: "соблюдать", definition: "respecter une règle (perf. : соблюсти)", type: "" },
  { terme: "нарушать", definition: "enfreindre une règle (perf. : нарушить)", type: "" },
  { terme: "запрещать", definition: "interdire (perf. : запретить)", type: "" },
  { terme: "разрешать", definition: "autoriser (perf. : разрешить)", type: "" },
  { terme: "требовать", definition: "exiger (perf. : потребовать)", type: "" },
  { terme: "обсуждать", definition: "débattre d'une question (perf. : обсудить)", type: "" },
  { terme: "убеждать", definition: "amener quelqu'un à changer d'avis (perf. : убедить)", type: "" },
  { terme: "спорить", definition: "défendre son avis contre celui d'un autre (durée : поспорить)", type: "" },
  { terme: "обжаловать", definition: "contester une décision devant une autorité (même forme au perfectif)", type: "" },
  { terme: "бастовать", definition: "cesser le travail pour obtenir gain de cause (durée : побастовать)", type: "" },
  // —— 20 expressions ——
  { terme: "закон что дышло", definition: "la règle change selon la personne qui l'applique (litt. la loi est un timon)", type: "expression" },
  { terme: "один в поле не воин", definition: "seul, on ne gagne pas un combat collectif", type: "expression" },
  { terme: "рука руку моет", definition: "des complices se rendent service entre eux (litt. une main lave l'autre)", type: "expression" },
  { terme: "своя рубашка ближе к телу", definition: "chacun pense d'abord à son intérêt (litt. sa chemise est plus près du corps)", type: "expression" },
  { terme: "человек человеку волк", definition: "les gens peuvent se montrer très durs les uns envers les autres", type: "expression" },
  { terme: "яблоко от яблони недалеко падает", definition: "un enfant reprend souvent les traits de ses parents", type: "expression" },
  { terme: "выше головы не прыгнешь", definition: "on ne dépasse pas ses propres limites", type: "expression" },
  { terme: "по одежке встречают", definition: "on juge d'abord quelqu'un sur son apparence", type: "expression" },
  { terme: "молчание — знак согласия", definition: "ne pas répondre est pris pour un oui", type: "expression" },
  { terme: "лучше синица в руках, чем журавль в небе", definition: "un avantage sûr vaut mieux qu'une promesse lointaine", type: "expression" },
  { terme: "не плюй в колодец", definition: "ne gâche pas une ressource dont tu pourrais avoir besoin (litt. ne crache pas dans le puits)", type: "expression" },
  { terme: "не рой другому яму", definition: "qui prépare un mauvais coup risque d'en pâtir (litt. ne creuse pas de fosse pour autrui)", type: "expression" },
  { terme: "как аукнется, так и откликнется", definition: "on reçoit en retour ce que l'on a provoqué", type: "expression" },
  { terme: "два сапога пара", definition: "ces deux-là se ressemblent et se valent", type: "expression" },
  { terme: "одним миром мазаны", definition: "ils sont du même acabit (litt. oints de la même huile)", type: "expression" },
  { terme: "рыбак рыбака видит издалека", definition: "ceux qui se ressemblent se reconnaissent tout de suite", type: "expression" },
  { terme: "в чужой монастырь со своим уставом не ходят", definition: "on n'impose pas ses règles chez les autres", type: "expression" },
  { terme: "на миру и смерть красна", definition: "une épreuve est plus légère quand elle est partagée", type: "expression" },
  { terme: "что посеешь, то и пожнешь", definition: "on récolte les conséquences de ses actes", type: "expression" },
  { terme: "гнуть свою линию", definition: "camper sur son idée sans écouter les autres", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-06-societe-debats.xlsx"));
