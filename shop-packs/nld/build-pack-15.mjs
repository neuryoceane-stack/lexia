/**
 * Pack 15 — Nature & animaux (langue nld).
 * Néerlandais NL, articles de/het, verbes séparables signalés.
 * Orthographe officielle (Woordenlijst), pas de belgicismes.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "het dier", definition: "animal", type: "" },
  { terme: "de hond", definition: "chien", type: "" },
  { terme: "de kat", definition: "chat", type: "" },
  { terme: "de wolf", definition: "loup", type: "" },
  { terme: "de vogel", definition: "oiseau", type: "" },
  { terme: "het paard", definition: "cheval", type: "" },
  { terme: "de koe", definition: "vache", type: "" },
  { terme: "het schaap", definition: "mouton", type: "" },
  { terme: "de leeuw", definition: "lion", type: "" },
  { terme: "de beer", definition: "ours", type: "" },
  { terme: "de dolfijn", definition: "dauphin", type: "" },
  { terme: "de bij", definition: "abeille", type: "" },
  { terme: "de vlinder", definition: "papillon", type: "" },
  { terme: "de spin", definition: "araignée", type: "" },
  { terme: "de slang", definition: "serpent", type: "" },
  { terme: "de haas", definition: "lièvre", type: "" },
  { terme: "de vos", definition: "renard", type: "" },
  { terme: "het hert", definition: "cerf", type: "" },
  { terme: "de adelaar", definition: "aigle", type: "" },
  { terme: "de kikker", definition: "grenouille", type: "" },
  { terme: "de schildpad", definition: "tortue", type: "" },
  { terme: "de krab", definition: "crabe", type: "" },
  { terme: "de walvis", definition: "baleine", type: "" },
  { terme: "het insect", definition: "insecte", type: "" },
  { terme: "de kudde", definition: "troupeau ou meute", type: "" },
  { terme: "het hol", definition: "terrier d'un animal", type: "" },
  { terme: "het nest", definition: "nid", type: "" },
  { terme: "de poot", definition: "patte d'un animal", type: "" },
  { terme: "de vleugel", definition: "aile", type: "" },
  { terme: "het woud", definition: "forêt dense", type: "" },
  { terme: "het bos", definition: "bois, étendue d'arbres", type: "" },
  { terme: "de berg", definition: "montagne", type: "" },
  { terme: "de heuvel", definition: "colline", type: "" },
  { terme: "de vallei", definition: "vallée", type: "" },
  { terme: "de rivier", definition: "rivière", type: "" },
  { terme: "het meer", definition: "lac", type: "" },
  { terme: "de zee", definition: "mer", type: "" },
  { terme: "het strand", definition: "plage", type: "" },
  { terme: "het eiland", definition: "île", type: "" },
  { terme: "de woestijn", definition: "désert", type: "" },
  { terme: "de weide", definition: "pré", type: "" },
  { terme: "de boom", definition: "arbre", type: "" },
  { terme: "de bloem", definition: "fleur", type: "" },
  { terme: "het blad", definition: "feuille d'arbre", type: "" },
  { terme: "de wortel", definition: "racine d'une plante", type: "" },
  { terme: "de tak", definition: "branche d'arbre", type: "" },
  { terme: "het gras", definition: "herbe", type: "" },
  { terme: "het zaad", definition: "graine", type: "" },
  { terme: "de vrucht", definition: "fruit au sens botanique", type: "" },
  { terme: "het uitzicht", definition: "vue panoramique sur la nature", type: "" },
  { terme: "de rots", definition: "rocher", type: "" },
  { terme: "het zand", definition: "sable", type: "" },
  { terme: "de golf", definition: "vague", type: "" },
  { terme: "het getij", definition: "marée", type: "" },
  { terme: "de wind", definition: "vent", type: "" },
  { terme: "de nevel", definition: "brume légère", type: "" },
  { terme: "de sneeuw", definition: "neige", type: "" },
  { terme: "het ijs", definition: "glace, eau gelée", type: "" },
  { terme: "de stortbui", definition: "averse très forte, pluie torrentielle", type: "" },
  { terme: "de donder", definition: "tonnerre", type: "" },
  { terme: "het weerlicht", definition: "flash lumineux d'un orage dans le ciel", type: "" },
  { terme: "de regenboog", definition: "arc-en-ciel", type: "" },
  { terme: "de dageraad", definition: "aube", type: "" },
  { terme: "de zonsondergang", definition: "coucher du soleil", type: "" },
  { terme: "de waterval", definition: "cascade", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "blaffen", definition: "aboyer", type: "" },
  { terme: "miauwen", definition: "miauler", type: "" },
  { terme: "vliegen", definition: "voler dans les airs", type: "" },
  { terme: "drijven", definition: "flotter à la surface de l'eau", type: "" },
  { terme: "kruipen", definition: "ramper", type: "" },
  { terme: "bloeien", definition: "fleurir", type: "" },
  { terme: "ontkiemen", definition: "germer", type: "" },
  { terme: "verwelken", definition: "se faner", type: "" },
  { terme: "uitbloeien", definition: "éclore, pour une fleur ; verbe séparable : uit + bloeien", type: "" },
  { terme: "trekken", definition: "migrer, pour les oiseaux", type: "" },
  { terme: "in winterslaap gaan", definition: "hiberner", type: "" },
  { terme: "temmen", definition: "domestiquer", type: "" },
  { terme: "begieten", definition: "arroser une plante", type: "" },
  { terme: "snoeien", definition: "tailler un arbre ou un arbuste", type: "" },
  { terme: "opkomen", definition: "se lever, pour le soleil ou la lune ; verbe séparable : op + komen", type: "" },
  // —— 20 expressions ——
  { terme: "de mist in gaan", definition: "se tromper du tout au tout (litt. aller dans le brouillard)", type: "expression" },
  { terme: "als een vis op het droge", definition: "être mal à l'aise, hors de son élément (litt. comme un poisson sur le sec)", type: "expression" },
  { terme: "als de kat van huis is, dansen de muizen op tafel", definition: "quand le chat est parti, les souris dansent sur la table", type: "expression" },
  { terme: "van een mug een olifant maken", definition: "grossir un détail (litt. faire un éléphant d'un moustique)", type: "expression" },
  { terme: "de boel op zijn beloop laten", definition: "laisser les choses suivre leur cours sans intervenir", type: "expression" },
  { terme: "een blaffende hond bijt niet", definition: "qui beaucoup menace, peu frappe", type: "expression" },
  { terme: "beter een vogel in de hand dan tien in de lucht", definition: "mieux vaut un oiseau dans la main que dix dans le ciel", type: "expression" },
  { terme: "met de mond vol tanden staan", definition: "rester sans voix, ne pas savoir quoi répondre (litt. se tenir la bouche pleine de dents)", type: "expression" },
  { terme: "doen alsof je neus bloedt", definition: "feindre l'innocence (litt. faire comme si ton nez saignait)", type: "expression" },
  { terme: "iemand een vlieg in de oren stoppen", definition: "éveiller un doute (litt. mettre une mouche dans l'oreille)", type: "expression" },
  { terme: "het vriest dat het kraakt", definition: "il fait un froid de canard", type: "expression" },
  { terme: "met een kluitje in het riet gestuurd worden", definition: "repartir bredouille, sans réponse", type: "expression" },
  { terme: "oude koeien uit de sloot halen", definition: "ressasser le passé (litt. tirer de vieilles vaches du fossé)", type: "expression" },
  { terme: "de oren spitsen", definition: "tendre l'oreille", type: "expression" },
  { terme: "vrij als een vogel", definition: "libre comme l'air", type: "expression" },
  { terme: "koppig als een ezel", definition: "têtu comme un mulet", type: "expression" },
  { terme: "het zwarte schaap", definition: "brebis galeuse du groupe", type: "expression" },
  { terme: "als een vis in het water", definition: "être parfaitement à son aise (litt. comme un poisson dans l'eau)", type: "expression" },
  { terme: "zo stil als een vis", definition: "muet comme une carpe", type: "expression" },
  { terme: "één zwaluw maakt nog geen zomer", definition: "un seul signe ne fait pas une tendance", type: "expression" },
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