/**
 * Pack 5 — Santé & corps (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "ciało", definition: "organisme physique d'une personne (n.)", type: "" },
  { terme: "głowa", definition: "partie du corps qui porte le visage et le cerveau (ż.)", type: "" },
  { terme: "szyja", definition: "partie qui relie la tête au tronc (ż.)", type: "" },
  { terme: "ramię", definition: "haut du bras, de l'épaule au coude (n.)", type: "" },
  { terme: "łokieć", definition: "articulation qui plie le bras (m.)", type: "" },
  { terme: "nadgarstek", definition: "articulation entre la main et l'avant-bras (m.)", type: "" },
  { terme: "palec", definition: "doigt de la main ou orteil du pied (m.)", type: "" },
  { terme: "pierś", definition: "partie avant du tronc, poitrine (ż.)", type: "" },
  { terme: "plecy", definition: "face arrière du tronc, dos (pl.)", type: "" },
  { terme: "brzuch", definition: "partie du corps qui contient l'estomac et les intestins, ventre (m.)", type: "" },
  { terme: "biodro", definition: "articulation entre la jambe et le bassin, hanche (n.)", type: "" },
  { terme: "kolano", definition: "articulation qui plie la jambe, genou (n.)", type: "" },
  { terme: "kostka", definition: "articulation entre la jambe et le pied, cheville (ż.)", type: "" },
  { terme: "stopa", definition: "partie du corps sur laquelle on marche, pied (ż.)", type: "" },
  { terme: "kręgosłup", definition: "colonne osseuse qui soutient le dos (m.)", type: "" },
  { terme: "kość", definition: "élément dur du squelette (ż.)", type: "" },
  { terme: "mięsień", definition: "organe qui se contracte pour produire le mouvement (m.)", type: "" },
  { terme: "staw", definition: "point de jonction mobile entre deux os (m.)", type: "" },
  { terme: "skóra", definition: "enveloppe souple qui recouvre le corps (ż.)", type: "" },
  { terme: "serce", definition: "organe qui pompe le sang dans le corps (n.)", type: "" },
  { terme: "płuca", definition: "organes de la respiration (pl.)", type: "" },
  { terme: "żołądek", definition: "poche digestive où arrivent les aliments, estomac (m.)", type: "" },
  { terme: "wątroba", definition: "organe qui filtre le sang et produit la bile, foie (ż.)", type: "" },
  { terme: "nerka", definition: "organe qui filtre le sang et fabrique l'urine, rein (ż.)", type: "" },
  { terme: "mózg", definition: "organe du crâne qui commande la pensée et les mouvements, cerveau (m.)", type: "" },
  { terme: "krew", definition: "liquide rouge qui circule dans les vaisseaux (ż.)", type: "" },
  { terme: "puls", definition: "battement des artères que l'on sent au poignet (m.)", type: "" },
  { terme: "ciśnienie", definition: "pression du sang dans les artères, tension (n.)", type: "" },
  { terme: "zdrowie", definition: "bon état général du corps et de l'esprit (n.)", type: "" },
  { terme: "choroba", definition: "trouble qui altère la santé (ż.)", type: "" },
  { terme: "objaw", definition: "signe qui révèle une maladie (m.)", type: "" },
  { terme: "ból", definition: "sensation désagréable ressentie dans le corps (m.)", type: "" },
  { terme: "gorączka", definition: "élévation anormale de la température du corps (ż.)", type: "" },
  { terme: "kaszel", definition: "expulsion bruyante d'air par la gorge (m.)", type: "" },
  { terme: "katar", definition: "nez qui coule, rhume léger, et non un catarrhe (m.)", type: "" },
  { terme: "przeziębienie", definition: "rhume dû au froid, avec toux et nez bouché (n.)", type: "" },
  { terme: "grypa", definition: "infection virale avec forte fièvre et courbatures (ż.)", type: "" },
  { terme: "alergia", definition: "réaction excessive du corps à une substance (ż.)", type: "" },
  { terme: "wysypka", definition: "plaques rouges apparues sur la peau (ż.)", type: "" },
  { terme: "rana", definition: "coupure ou lésion qui saigne (ż.)", type: "" },
  { terme: "złamanie", definition: "os cassé (n.)", type: "" },
  { terme: "skręcenie", definition: "torsion douloureuse d'une articulation, entorse (n.)", type: "" },
  { terme: "zawrót głowy", definition: "impression que tout tourne autour de soi, vertige (m.)", type: "" },
  { terme: "mdłości", definition: "envie de vomir, nausée (pl.)", type: "" },
  { terme: "lekarz", definition: "médecin qui soigne les malades (m.)", type: "" },
  { terme: "pielęgniarka", definition: "soignante qui s'occupe des malades à l'hôpital (ż.)", type: "" },
  { terme: "pacjent", definition: "personne qui reçoit des soins médicaux (m.)", type: "" },
  { terme: "szpital", definition: "établissement qui accueille et soigne les malades (m.)", type: "" },
  { terme: "przychodnia", definition: "centre de consultations médicales sans hospitalisation (ż.)", type: "" },
  { terme: "gabinet", definition: "pièce où le médecin reçoit ses patients, et non un meuble (m.)", type: "" },
  { terme: "pogotowie", definition: "service médical qui intervient en urgence (n.)", type: "" },
  { terme: "izba przyjęć", definition: "service qui enregistre les patients à leur arrivée à l'hôpital (ż.)", type: "" },
  { terme: "badanie", definition: "examen médical pour vérifier l'état de santé (n.)", type: "" },
  { terme: "wynik", definition: "résultat d'une analyse ou d'un examen (m.)", type: "" },
  { terme: "diagnoza", definition: "identification d'une maladie par le médecin (ż.)", type: "" },
  { terme: "zabieg", definition: "acte médical ou chirurgical de courte durée (m.)", type: "" },
  { terme: "operacja", definition: "intervention du chirurgien sur le corps (ż.)", type: "" },
  { terme: "zastrzyk", definition: "piqûre qui injecte un produit sous la peau (m.)", type: "" },
  { terme: "szczepionka", definition: "produit qui protège contre une maladie (ż.)", type: "" },
  { terme: "lek", definition: "substance qui soigne, médicament (m.)", type: "" },
  { terme: "tabletka", definition: "comprimé à avaler (ż.)", type: "" },
  { terme: "recepta", definition: "ordonnance du médecin, et non une recette de cuisine (ż.)", type: "" },
  { terme: "apteka", definition: "magasin où l'on achète des médicaments (ż.)", type: "" },
  { terme: "dieta", definition: "régime alimentaire suivi pour la santé ou le poids (ż.)", type: "" },
  { terme: "kondycja", definition: "forme physique générale d'une personne (ż.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "boleć", definition: "faire souffrir une partie du corps (dokonany : zaboleć)", type: "" },
  { terme: "kaszleć", definition: "tousser (dokonany : zakaszleć)", type: "" },
  { terme: "kichać", definition: "éternuer (dokonany : kichnąć)", type: "" },
  { terme: "przeziębiać się", definition: "attraper un rhume (dokonany : przeziębić się)", type: "" },
  { terme: "leczyć", definition: "soigner un malade ou une maladie (dokonany : wyleczyć)", type: "" },
  { terme: "badać", definition: "examiner un patient (dokonany : zbadać)", type: "" },
  { terme: "zdrowieć", definition: "retrouver la santé après une maladie (dokonany : wyzdrowieć)", type: "" },
  { terme: "chorować", definition: "être malade pendant un certain temps (dokonany : zachorować)", type: "" },
  { terme: "zażywać", definition: "avaler un médicament (dokonany : zażyć)", type: "" },
  { terme: "szczepić", definition: "vacciner contre une maladie (dokonany : zaszczepić)", type: "" },
  { terme: "opatrywać", definition: "mettre un pansement sur une plaie (dokonany : opatrzyć)", type: "" },
  { terme: "mierzyć", definition: "prendre la température ou la tension de quelqu'un (dokonany : zmierzyć)", type: "" },
  { terme: "mdleć", definition: "perdre connaissance un instant (dokonany : zemdleć)", type: "" },
  { terme: "dochodzić do siebie", definition: "reprendre des forces après un malaise ou une maladie (dokonany : dojść do siebie)", type: "" },
  { terme: "wypisywać", definition: "rédiger une ordonnance ou une sortie d'hôpital (dokonany : wypisać)", type: "" },
  // —— 20 expressions ——
  { terme: "mieć serce na dłoni", definition: "se montrer très généreux et sincère (litt. avoir le cœur sur la paume)", type: "expression" },
  { terme: "wziąć sobie do serca", definition: "prendre un conseil ou un reproche très au sérieux (litt. le prendre à cœur)", type: "expression" },
  { terme: "kamień spadł z serca", definition: "être soulagé d'un grand souci (litt. une pierre est tombée du cœur)", type: "expression" },
  { terme: "zdrowy jak ryba", definition: "être en excellente santé (litt. sain comme un poisson)", type: "expression" },
  { terme: "mieć nerwy ze stali", definition: "garder son calme dans les moments tendus (litt. avoir des nerfs d'acier)", type: "expression" },
  { terme: "drżeć jak osika", definition: "trembler de peur ou de froid (litt. trembler comme un tremble)", type: "expression" },
  { terme: "postawić na nogi", definition: "rétablir quelqu'un qui allait mal (litt. remettre debout)", type: "expression" },
  { terme: "łamać sobie głowę", definition: "chercher longuement la solution d'un problème (litt. se casser la tête)", type: "expression" },
  { terme: "mieć głowę na karku", definition: "être raisonnable et débrouillard (litt. avoir la tête sur la nuque)", type: "expression" },
  { terme: "wstać lewą nogą", definition: "être de mauvaise humeur dès le matin (litt. se lever du pied gauche)", type: "expression" },
  { terme: "stać jedną nogą w grobie", definition: "être très âgé ou gravement malade (litt. se tenir d'un pied dans la tombe)", type: "expression" },
  { terme: "mieć oczy dookoła głowy", definition: "tout remarquer autour de soi (litt. avoir des yeux tout autour de la tête)", type: "expression" },
  { terme: "krew ścina się w żyłach", definition: "être glacé d'effroi (litt. le sang caille dans les veines)", type: "expression" },
  { terme: "zachować zimną krew", definition: "ne pas perdre son sang-froid face au danger (litt. garder le sang froid)", type: "expression" },
  { terme: "dostać białej gorączki", definition: "être pris d'une rage folle (litt. attraper la fièvre blanche)", type: "expression" },
  { terme: "mówić przez zaciśnięte zęby", definition: "parler en retenant sa colère (litt. parler à travers les dents serrées)", type: "expression" },
  { terme: "zjeść zęby na czymś", definition: "acquérir une longue expérience dans un domaine (litt. y avoir usé ses dents)", type: "expression" },
  { terme: "poczuć na własnej skórze", definition: "subir soi-même les conséquences d'un fait (litt. le sentir sur sa propre peau)", type: "expression" },
  { terme: "paść z nóg", definition: "être à bout de forces (litt. tomber des jambes)", type: "expression" },
  { terme: "lepiej zapobiegać niż leczyć", definition: "mieux vaut prévenir un mal que le soigner (proverbe)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-05-sante-corps.xlsx"));
