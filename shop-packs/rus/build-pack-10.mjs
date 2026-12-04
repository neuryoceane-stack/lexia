/**
 * Pack 10 — Culture & arts (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "искусство", definition: "art (n.)", type: "" },
  { terme: "культура", definition: "ensemble des arts et des manières d'une société (f.)", type: "" },
  { terme: "художник", definition: "personne qui peint ou dessine (m.)", type: "" },
  { terme: "картина", definition: "tableau peint (f.)", type: "" },
  { terme: "рисунок", definition: "dessin (m.)", type: "" },
  { terme: "краска", definition: "peinture dont se sert un artiste (f.)", type: "" },
  { terme: "кисть", definition: "pinceau ; la main, du poignet aux doigts, se dit aussi кисть (f.)", type: "" },
  { terme: "музей", definition: "musée (m.)", type: "" },
  { terme: "выставка", definition: "exposition (f.)", type: "" },
  { terme: "скульптура", definition: "sculpture (f.)", type: "" },
  { terme: "памятник", definition: "monument élevé en mémoire de quelqu'un (m.)", type: "" },
  { terme: "архитектура", definition: "art de concevoir les bâtiments (f.)", type: "" },
  { terme: "стиль", definition: "style, manière reconnaissable (m.)", type: "" },
  { terme: "шедевр", definition: "œuvre considérée comme majeure (m.)", type: "" },
  { terme: "вдохновение", definition: "inspiration (n.)", type: "" },
  { terme: "творчество", definition: "activité par laquelle on crée (n.)", type: "" },
  { terme: "писатель", definition: "écrivain (m.)", type: "" },
  { terme: "поэт", definition: "poète (m.)", type: "" },
  { terme: "стихотворение", definition: "poème (n.)", type: "" },
  { terme: "роман", definition: "roman ; le mot désigne aussi une histoire d'amour (m.)", type: "" },
  { terme: "рассказ", definition: "récit court (m.)", type: "" },
  { terme: "книга", definition: "livre (f.)", type: "" },
  { terme: "страница", definition: "page (f.)", type: "" },
  { terme: "герой", definition: "personnage principal d'une histoire (m.)", type: "" },
  { terme: "театр", definition: "théâtre, le lieu et l'art de la scène (m.)", type: "" },
  { terme: "спектакль", definition: "pièce jouée sur scène, et non un concert ou un match (m.)", type: "" },
  { terme: "сцена", definition: "plateau où jouent les acteurs (f.)", type: "" },
  { terme: "актер", definition: "acteur (m.)", type: "" },
  { terme: "роль", definition: "rôle tenu par un acteur (f.)", type: "" },
  { terme: "репетиция", definition: "répétition avant une représentation (f.)", type: "" },
  { terme: "афиша", definition: "affiche qui annonce un spectacle (f.)", type: "" },
  { terme: "зритель", definition: "personne qui assiste dans la salle (m.)", type: "" },
  { terme: "кино", definition: "cinéma (n.)", type: "" },
  { terme: "фильм", definition: "film (m.)", type: "" },
  { terme: "режиссер", definition: "personne qui dirige un film ou une pièce (m.)", type: "" },
  { terme: "музыка", definition: "musique (f.)", type: "" },
  { terme: "песня", definition: "chanson (f.)", type: "" },
  { terme: "мелодия", definition: "air, suite de notes (f.)", type: "" },
  { terme: "концерт", definition: "concert (m.)", type: "" },
  { terme: "гитара", definition: "guitare (f.)", type: "" },
  { terme: "пианино", definition: "piano (n.)", type: "" },
  { terme: "скрипка", definition: "violon (f.)", type: "" },
  { terme: "оркестр", definition: "orchestre (m.)", type: "" },
  { terme: "певец", definition: "chanteur ; au féminin, певица (m.)", type: "" },
  { terme: "танец", definition: "danse (m.)", type: "" },
  { terme: "опера", definition: "opéra (f.)", type: "" },
  { terme: "нота", definition: "note écrite sur une portée (f.)", type: "" },
  { terme: "фокус", definition: "tour de magie ; en optique, le foyer d'une lentille (m.)", type: "" },
  { terme: "цирк", definition: "cirque (m.)", type: "" },
  { terme: "фестиваль", definition: "festival (m.)", type: "" },
  { terme: "традиция", definition: "pratique transmise d'une génération à l'autre (f.)", type: "" },
  { terme: "праздник", definition: "jour de fête (m.)", type: "" },
  { terme: "костюм", definition: "costume de scène, ou complet veston (m.)", type: "" },
  { terme: "жанр", definition: "genre artistique (m.)", type: "" },
  { terme: "талант", definition: "don pour un art (m.)", type: "" },
  { terme: "рецензия", definition: "texte qui juge une œuvre (f.)", type: "" },
  { terme: "альбом", definition: "album de musique ou d'images (m.)", type: "" },
  { terme: "смокинг", definition: "tenue de soirée masculine, et non le fait de fumer (m.)", type: "" },
  { terme: "занавес", definition: "rideau qui ferme la scène (m.)", type: "" },
  { terme: "аплодисменты", definition: "applaudissements (m., au pluriel)", type: "" },
  { terme: "балет", definition: "ballet (m.)", type: "" },
  { terme: "ритм", definition: "rythme (m.)", type: "" },
  { terme: "композитор", definition: "personne qui compose de la musique (m.)", type: "" },
  { terme: "декорация", definition: "décor installé sur une scène (f.)", type: "" },
  { terme: "классика", definition: "œuvres devenues des références (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "рисовать", definition: "dessiner (perf. : нарисовать)", type: "" },
  { terme: "писать", definition: "écrire, ou peindre un tableau (perf. : написать)", type: "" },
  { terme: "читать", definition: "lire (perf. : прочитать)", type: "" },
  { terme: "петь", definition: "chanter (perf. : спеть)", type: "" },
  { terme: "танцевать", definition: "danser (perf. : станцевать)", type: "" },
  { terme: "исполнять", definition: "interpréter un morceau ou un rôle (perf. : исполнить)", type: "" },
  { terme: "репетировать", definition: "répéter un spectacle (perf. : отрепетировать)", type: "" },
  { terme: "выступать", definition: "se produire devant un public (perf. : выступить)", type: "" },
  { terme: "аплодировать", definition: "applaudir (durée : поаплодировать)", type: "" },
  { terme: "сочинять", definition: "composer un texte ou une musique (perf. : сочинить)", type: "" },
  { terme: "изображать", definition: "représenter quelque chose par l'image ou le jeu (perf. : изобразить)", type: "" },
  { terme: "посещать", definition: "aller à un musée, un cours ou un spectacle (perf. : посетить)", type: "" },
  { terme: "вдохновлять", definition: "donner l'envie de créer (perf. : вдохновить)", type: "" },
  { terme: "выбирать", definition: "choisir (perf. : выбрать)", type: "" },
  { terme: "восхищаться", definition: "admirer (perf. : восхититься)", type: "" },
  // —— 20 expressions ——
  { terme: "играть первую скрипку", definition: "tenir le premier rôle (litt. jouer du premier violon)", type: "expression" },
  { terme: "задавать тон", definition: "imposer la manière dont les autres vont suivre", type: "expression" },
  { terme: "ломать комедию", definition: "faire semblant, en exagérant ses sentiments", type: "expression" },
  { terme: "петь дифирамбы", definition: "couvrir quelqu'un d'éloges excessifs", type: "expression" },
  { terme: "петь с чужого голоса", definition: "répéter l'opinion d'un autre sans la penser", type: "expression" },
  { terme: "лебединая песня", definition: "dernière œuvre ou dernier succès de quelqu'un", type: "expression" },
  { terme: "другим голосом запеть", definition: "changer brusquement de discours", type: "expression" },
  { terme: "медведь на ухо наступил", definition: "chanter ou jouer complètement faux (litt. un ours a marché sur l'oreille)", type: "expression" },
  { terme: "для галочки", definition: "fait pour la forme, sans conviction", type: "expression" },
  { terme: "на вкус и цвет товарищей нет", definition: "les goûts ne se discutent pas", type: "expression" },
  { terme: "за кулисами", definition: "à l'abri du public, là où se prépare vraiment la chose", type: "expression" },
  { terme: "картина маслом", definition: "une scène tellement parlante qu'elle semble peinte", type: "expression" },
  { terme: "сгущать краски", definition: "présenter une situation pire qu'elle n'est", type: "expression" },
  { terme: "видеть в розовом свете", definition: "voir une situation plus belle qu'elle n'est", type: "expression" },
  { terme: "не так страшен черт, как его малюют", definition: "la chose fait plus peur qu'elle n'est vraiment dangereuse", type: "expression" },
  { terme: "заливаться соловьем", definition: "parler avec un brio qui cherche à séduire (litt. chanter comme un rossignol)", type: "expression" },
  { terme: "старая песня", definition: "un discours que l'on a déjà entendu trop souvent", type: "expression" },
  { terme: "сойти со сцены", definition: "ne plus compter, quitter le devant de la scène", type: "expression" },
  { terme: "как по нотам", definition: "se dérouler exactement comme prévu (litt. comme sur une partition)", type: "expression" },
  { terme: "красота требует жертв", definition: "obtenir un bel effet demande des efforts ou des renoncements", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-10-culture-arts.xlsx"));
