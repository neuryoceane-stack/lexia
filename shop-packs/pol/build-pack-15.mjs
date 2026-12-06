/**
 * Pack 15 — Nature & animaux (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "zwierzę", definition: "être vivant qui n'est ni une plante ni un humain (n.)", type: "" },
  { terme: "pies", definition: "animal domestique qui aboie, chien (m.)", type: "" },
  { terme: "kot", definition: "petit félin domestique, chat (m.)", type: "" },
  { terme: "koń", definition: "grand animal que l'on monte ou qui tire des charges, cheval (m.)", type: "" },
  { terme: "krowa", definition: "femelle du taureau élevée pour son lait (ż.)", type: "" },
  { terme: "owca", definition: "animal de ferme élevé pour sa laine, mouton ou brebis (ż.)", type: "" },
  { terme: "koza", definition: "animal de ferme à cornes qui donne du lait, chèvre (ż.)", type: "" },
  { terme: "świnia", definition: "animal de ferme élevé pour sa viande, cochon (ż.)", type: "" },
  { terme: "kura", definition: "oiseau de basse-cour qui pond des œufs, poule (ż.)", type: "" },
  { terme: "wilk", definition: "animal sauvage proche du chien qui vit en meute, loup (m.)", type: "" },
  { terme: "lis", definition: "petit carnivore roux à la queue touffue, renard (m.)", type: "" },
  { terme: "niedźwiedź", definition: "grand mammifère sauvage à la fourrure épaisse, ours (m.)", type: "" },
  { terme: "jeleń", definition: "grand animal des forêts aux bois ramifiés, cerf (m.)", type: "" },
  { terme: "dzik", definition: "cochon sauvage des forêts, sanglier (m.)", type: "" },
  { terme: "zając", definition: "animal rapide aux longues oreilles, plus grand que le lapin, lièvre (m.)", type: "" },
  { terme: "wiewiórka", definition: "petit rongeur roux qui grimpe aux arbres, écureuil (ż.)", type: "" },
  { terme: "jeż", definition: "petit animal couvert de piquants, hérisson (m.)", type: "" },
  { terme: "żubr", definition: "grand bovidé sauvage des forêts de Pologne, bison d'Europe (m.)", type: "" },
  { terme: "łoś", definition: "plus grand cervidé d'Europe, élan (m.)", type: "" },
  { terme: "ptak", definition: "animal à plumes qui vole en général, oiseau (m.)", type: "" },
  { terme: "orzeł", definition: "grand oiseau de proie, aigle (m.)", type: "" },
  { terme: "bocian", definition: "grand oiseau blanc aux pattes rouges qui niche sur les toits, cigogne (m.)", type: "" },
  { terme: "sowa", definition: "oiseau de proie nocturne, chouette ou hibou (ż.)", type: "" },
  { terme: "wróbel", definition: "petit oiseau brun très répandu en ville, moineau (m.)", type: "" },
  { terme: "kruk", definition: "grand oiseau noir au cri rauque, corbeau (m.)", type: "" },
  { terme: "motyl", definition: "insecte aux ailes colorées, papillon (m.)", type: "" },
  { terme: "pszczoła", definition: "insecte qui produit le miel, abeille (ż.)", type: "" },
  { terme: "mrówka", definition: "petit insecte qui vit en colonie, fourmi (ż.)", type: "" },
  { terme: "pająk", definition: "animal à huit pattes qui tisse une toile, araignée (m.)", type: "" },
  { terme: "żaba", definition: "petit animal qui saute près de l'eau, grenouille (ż.)", type: "" },
  { terme: "wąż", definition: "reptile au corps long et sans pattes, serpent (m.)", type: "" },
  { terme: "łabędź", definition: "grand oiseau blanc au long cou qui nage sur les lacs, cygne (m.)", type: "" },
  { terme: "delfin", definition: "mammifère marin intelligent au long museau (m.)", type: "" },
  { terme: "wieloryb", definition: "plus grand mammifère marin, baleine (m.)", type: "" },
  { terme: "rekin", definition: "grand poisson marin carnivore aux dents tranchantes, requin (m.)", type: "" },
  { terme: "drzewo", definition: "grande plante au tronc de bois (n.)", type: "" },
  { terme: "dąb", definition: "arbre robuste qui donne des glands, chêne (m.)", type: "" },
  { terme: "sosna", definition: "conifère aux longues aiguilles, pin (ż.)", type: "" },
  { terme: "brzoza", definition: "arbre à l'écorce blanche, bouleau (ż.)", type: "" },
  { terme: "liść", definition: "partie plate et verte d'une plante, feuille (m.)", type: "" },
  { terme: "gałąź", definition: "partie d'un arbre qui part du tronc, branche (ż.)", type: "" },
  { terme: "korzeń", definition: "partie de la plante enfoncée dans le sol, racine (m.)", type: "" },
  { terme: "kwiat", definition: "partie colorée d'une plante, qui précède le fruit, fleur (m.)", type: "" },
  { terme: "trawa", definition: "plante verte basse qui couvre les prés, herbe (ż.)", type: "" },
  { terme: "ślimak", definition: "petit animal mou à coquille spiralée, escargot (m.)", type: "" },
  { terme: "łąka", definition: "terrain couvert d'herbe et de fleurs, pré (ż.)", type: "" },
  { terme: "pole", definition: "terrain cultivé, champ, et non un pôle (n.)", type: "" },
  { terme: "puszcza", definition: "très grande forêt ancienne, peu exploitée (ż.)", type: "" },
  { terme: "góra", definition: "grande élévation naturelle du terrain, montagne (ż.)", type: "" },
  { terme: "szczyt", definition: "point le plus haut d'une montagne, sommet (m.)", type: "" },
  { terme: "dolina", definition: "creux allongé entre deux montagnes, vallée (ż.)", type: "" },
  { terme: "jaskinia", definition: "cavité naturelle creusée dans la roche, grotte (ż.)", type: "" },
  { terme: "rzeka", definition: "cours d'eau qui traverse une région, rivière ou fleuve (ż.)", type: "" },
  { terme: "jezioro", definition: "grande étendue d'eau entourée de terre, lac (n.)", type: "" },
  { terme: "morze", definition: "grande étendue d'eau salée (n.)", type: "" },
  { terme: "wydma", definition: "colline de sable formée par le vent, dune (ż.)", type: "" },
  { terme: "wyspa", definition: "terre entourée d'eau de tous les côtés, île (ż.)", type: "" },
  { terme: "wodospad", definition: "chute d'eau d'un cours d'eau qui tombe d'une hauteur (m.)", type: "" },
  { terme: "bagno", definition: "terrain humide couvert d'eau stagnante, marais (n.)", type: "" },
  { terme: "pustynia", definition: "région très sèche couverte de sable ou de roche (ż.)", type: "" },
  { terme: "krajobraz", definition: "aspect d'une étendue de pays vue depuis un lieu (m.)", type: "" },
  { terme: "gniazdo", definition: "abri construit par un oiseau pour ses petits, nid (n.)", type: "" },
  { terme: "futro", definition: "poil épais qui couvre un animal, fourrure (n.)", type: "" },
  { terme: "skrzydło", definition: "partie du corps qui permet à l'oiseau de voler, aile (n.)", type: "" },
  { terme: "pióro", definition: "élément léger qui couvre le corps d'un oiseau, plume (n.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "rosnąć", definition: "se développer en taille, pour une plante ou un être vivant (dokonany : urosnąć)", type: "" },
  { terme: "kwitnąć", definition: "produire des fleurs (dokonany : zakwitnąć)", type: "" },
  { terme: "więdnąć", definition: "perdre sa fraîcheur, pour une fleur (dokonany : zwiędnąć)", type: "" },
  { terme: "polować", definition: "chasser des animaux (dokonany : upolować)", type: "" },
  { terme: "karmić", definition: "donner à manger à un animal ou à un enfant (dokonany : nakarmić)", type: "" },
  { terme: "hodować", definition: "élever des animaux ou cultiver des plantes (dokonany : wyhodować)", type: "" },
  { terme: "wylęgać się", definition: "sortir de l'œuf, éclore (dokonany : wylęgnąć się)", type: "" },
  { terme: "gnieździć się", definition: "faire son nid, pour un oiseau (dokonany : zagnieździć się)", type: "" },
  { terme: "ćwierkać", definition: "émettre de petits cris aigus, pour un oiseau, gazouiller (dokonany : zaćwierkać)", type: "" },
  { terme: "latać", definition: "se déplacer dans les airs (dokonany : polatać)", type: "" },
  { terme: "szczekać", definition: "pousser des aboiements, pour un chien (dokonany : zaszczekać)", type: "" },
  { terme: "oswajać", definition: "habituer un animal sauvage à l'homme, apprivoiser (dokonany : oswoić)", type: "" },
  { terme: "zimować", definition: "passer l'hiver quelque part, pour un animal ou une plante (dokonany : przezimować)", type: "" },
  { terme: "paść się", definition: "manger de l'herbe dans un pré, pour le bétail (dokonany : napaść się)", type: "" },
  { terme: "zbierać jagody", definition: "cueillir des myrtilles en forêt (dokonany : zebrać jagody)", type: "" },
  // —— 20 expressions ——
  { terme: "wilk syty i owca cała", definition: "solution qui contente tout le monde (litt. le loup rassasié et la brebis intacte)", type: "expression" },
  { terme: "wilk w owczej skórze", definition: "personne dangereuse sous une apparence inoffensive (litt. loup en peau de brebis)", type: "expression" },
  { terme: "kozioł ofiarny", definition: "personne qu'on accuse à la place des vrais coupables (litt. bouc sacrificiel)", type: "expression" },
  { terme: "tu jest pies pogrzebany", definition: "voilà la véritable cause du problème (litt. c'est ici que le chien est enterré)", type: "expression" },
  { terme: "jak pies ogrodnika", definition: "qui garde ce dont il ne se sert pas pour empêcher les autres d'en profiter (litt. comme le chien du jardinier)", type: "expression" },
  { terme: "nadawać się psu na budę", definition: "ne servir strictement à rien (litt. être bon pour la niche du chien)", type: "expression" },
  { terme: "mieć kota na punkcie czegoś", definition: "être obsédé par quelque chose (litt. avoir un chat à propos de quelque chose)", type: "expression" },
  { terme: "w nocy wszystkie koty czarne", definition: "dans l'obscurité, on ne distingue plus les différences (litt. la nuit tous les chats sont noirs)", type: "expression" },
  { terme: "robić z komara słonia", definition: "exagérer un détail sans importance (litt. faire d'un moustique un éléphant)", type: "expression" },
  { terme: "jak słoń w składzie porcelany", definition: "très maladroit (litt. comme un éléphant dans un magasin de porcelaine)", type: "expression" },
  { terme: "czuć się jak ryba w wodzie", definition: "être parfaitement à l'aise (litt. se sentir comme un poisson dans l'eau)", type: "expression" },
  { terme: "niemy jak ryba", definition: "complètement silencieux (litt. muet comme un poisson)", type: "expression" },
  { terme: "siedzieć cicho jak mysz pod miotłą", definition: "se faire tout petit pour ne pas être remarqué (litt. rester silencieux comme une souris sous le balai)", type: "expression" },
  { terme: "pracowity jak mrówka", definition: "très travailleur (litt. laborieux comme une fourmi)", type: "expression" },
  { terme: "lwia część", definition: "la plus grande part d'un ensemble (litt. la part du lion)", type: "expression" },
  { terme: "dostać gęsiej skórki", definition: "avoir des frissons (litt. avoir la peau d'oie)", type: "expression" },
  { terme: "wrona wronie oka nie wykole", definition: "des gens du même milieu ne se nuisent pas (litt. la corneille ne crève pas l'œil de la corneille)", type: "expression" },
  { terme: "nie ma róży bez kolców", definition: "tout plaisir a son inconvénient (litt. pas de rose sans épines)", type: "expression" },
  { terme: "rosnąć jak grzyby po deszczu", definition: "se multiplier très vite (litt. pousser comme des champignons après la pluie)", type: "expression" },
  { terme: "szukać igły w stogu siana", definition: "chercher quelque chose d'introuvable (litt. chercher une aiguille dans une meule de foin)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-15-nature-animaux.xlsx"));
