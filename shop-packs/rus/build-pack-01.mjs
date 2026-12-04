/**
 * Pack 1 — Environnement & climat (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "климат", definition: "climat d'une région sur une longue durée (m.)", type: "" },
  { terme: "погода", definition: "temps qu'il fait à un moment donné (f.)", type: "" },
  { terme: "окружающая среда", definition: "milieu naturel qui entoure les êtres vivants (f.)", type: "" },
  { terme: "экология", definition: "liens entre les êtres vivants et leur milieu (f.)", type: "" },
  { terme: "загрязнение", definition: "pollution d'un air, d'une eau ou d'un sol (n.)", type: "" },
  { terme: "воздух", definition: "air que l'on respire (m.)", type: "" },
  { terme: "атмосфера", definition: "enveloppe gazeuse autour de la Terre (f.)", type: "" },
  { terme: "кислород", definition: "oxygène présent dans l'air (m.)", type: "" },
  { terme: "мусор", definition: "ordures ménagères (m.)", type: "" },
  { terme: "отход", definition: "résidu qu'il faut traiter ou jeter (m.)", type: "" },
  { terme: "свалка", definition: "décharge où s'entassent les déchets (f.)", type: "" },
  { terme: "бак", definition: "bac destiné aux ordures (m.)", type: "" },
  { terme: "сортировка", definition: "tri des déchets selon leur matière (f.)", type: "" },
  { terme: "переработка", definition: "recyclage qui permet de réutiliser une matière (f.)", type: "" },
  { terme: "пластик", definition: "matière plastique (m.)", type: "" },
  { terme: "упаковка", definition: "emballage d'un produit (f.)", type: "" },
  { terme: "одноразовый", definition: "conçu pour ne servir qu'une fois", type: "" },
  { terme: "биоразлагаемый", definition: "qui se décompose dans la nature", type: "" },
  { terme: "выброс", definition: "rejet d'un polluant dans l'air (m.)", type: "" },
  { terme: "выхлоп", definition: "gaz rejeté par un pot d'échappement (m.)", type: "" },
  { terme: "смог", definition: "brume épaisse due à la pollution (m.)", type: "" },
  { terme: "дым", definition: "fumée qui se dégage d'un feu (m.)", type: "" },
  { terme: "парниковый эффект", definition: "effet de serre qui réchauffe la planète (m.)", type: "" },
  { terme: "углекислый газ", definition: "dioxyde de carbone (m.)", type: "" },
  { terme: "потепление", definition: "réchauffement du climat (n.)", type: "" },
  { terme: "углеродный след", definition: "empreinte carbone laissée par une activité (m.)", type: "" },
  { terme: "засуха", definition: "longue période sans pluie (f.)", type: "" },
  { terme: "наводнение", definition: "inondation qui recouvre les terres (n.)", type: "" },
  { terme: "паводок", definition: "montée des eaux d'une rivière (m.)", type: "" },
  { terme: "пожар", definition: "incendie (m.)", type: "" },
  { terme: "ураган", definition: "vent d'une violence extrême (m.)", type: "" },
  { terme: "шторм", definition: "tempête, surtout en mer (m.)", type: "" },
  { terme: "гроза", definition: "orage, avec tonnerre et éclairs (f.)", type: "" },
  { terme: "молния", definition: "éclair dans le ciel (f.)", type: "" },
  { terme: "гром", definition: "tonnerre (m.)", type: "" },
  { terme: "ливень", definition: "pluie soudaine et très forte (m.)", type: "" },
  { terme: "снег", definition: "neige (m.)", type: "" },
  { terme: "град", definition: "grêle (m.)", type: "" },
  { terme: "туман", definition: "brouillard (m.)", type: "" },
  { terme: "ветер", definition: "vent (m.)", type: "" },
  { terme: "мороз", definition: "froid vif qui gèle (m.)", type: "" },
  { terme: "жара", definition: "chaleur lourde (f.)", type: "" },
  { terme: "влажность", definition: "humidité de l'air (f.)", type: "" },
  { terme: "облако", definition: "nuage (n.)", type: "" },
  { terme: "солнце", definition: "soleil (n.)", type: "" },
  { terme: "сезон", definition: "saison de l'année (m.)", type: "" },
  { terme: "весна", definition: "printemps (f.)", type: "" },
  { terme: "лето", definition: "été (n.)", type: "" },
  { terme: "осень", definition: "automne (f.)", type: "" },
  { terme: "зима", definition: "hiver (f.)", type: "" },
  { terme: "оттепель", definition: "redoux après une période de gel (f.)", type: "" },
  { terme: "гололед", definition: "verglas sur la route (m.)", type: "" },
  { terme: "метель", definition: "tempête de neige (f.)", type: "" },
  { terme: "радуга", definition: "arc-en-ciel (f.)", type: "" },
  { terme: "почва", definition: "couche de terre, sol (f.)", type: "" },
  { terme: "эрозия", definition: "usure du sol par l'eau ou le vent (f.)", type: "" },
  { terme: "удобрение", definition: "engrais apporté à la terre (n.)", type: "" },
  { terme: "заповедник", definition: "territoire où la nature est strictement protégée (m.)", type: "" },
  { terme: "вымирание", definition: "disparition complète d'une espèce (n.)", type: "" },
  { terme: "уголь", definition: "charbon utilisé comme combustible (m.)", type: "" },
  { terme: "нефть", definition: "pétrole brut (f.)", type: "" },
  { terme: "электростанция", definition: "centrale qui produit l'électricité (f.)", type: "" },
  { terme: "плотина", definition: "barrage qui retient l'eau (f.)", type: "" },
  { terme: "солнечная панель", definition: "panneau qui capte l'énergie du soleil (f.)", type: "" },
  { terme: "экономия", definition: "fait d'économiser une ressource, et non la science économique (f.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "загрязнять", definition: "polluer un milieu (perf. : загрязнить)", type: "" },
  { terme: "перерабатывать", definition: "recycler une matière usée (perf. : переработать)", type: "" },
  { terme: "сортировать", definition: "répartir des déchets par catégorie (perf. : отсортировать)", type: "" },
  { terme: "выбрасывать", definition: "jeter ce dont on ne veut plus (perf. : выбросить)", type: "" },
  { terme: "экономить", definition: "réduire ce que l'on consomme (perf. : сэкономить)", type: "" },
  { terme: "таять", definition: "fondre, pour la neige ou la glace (perf. : растаять)", type: "" },
  { terme: "очищать", definition: "dépolluer un air ou une eau (perf. : очистить)", type: "" },
  { terme: "беречь", definition: "préserver une ressource ou un milieu (perf. : сберечь)", type: "" },
  { terme: "расходовать", definition: "consommer une réserve (perf. : израсходовать)", type: "" },
  { terme: "вымирать", definition: "disparaître en tant qu'espèce (perf. : вымереть)", type: "" },
  { terme: "затоплять", definition: "recouvrir un terrain d'eau (perf. : затопить)", type: "" },
  { terme: "предсказывать", definition: "annoncer le temps à venir (perf. : предсказать)", type: "" },
  { terme: "сокращать", definition: "diminuer des rejets ou une consommation (perf. : сократить)", type: "" },
  { terme: "высаживать", definition: "mettre des plantes en pleine terre (perf. : высадить)", type: "" },
  { terme: "тушить", definition: "éteindre un incendie (perf. : потушить)", type: "" },
  // —— 20 expressions ——
  { terme: "как с гуся вода", definition: "les reproches glissent sans laisser de marque (litt. comme l'eau sur un jars)", type: "expression" },
  { terme: "буря в стакане воды", definition: "beaucoup d'agitation pour une affaire minuscule (litt. tempête dans un verre d'eau)", type: "expression" },
  { terme: "ждать у моря погоды", definition: "attendre sans rien faire qu'un problème se règle seul", type: "expression" },
  { terme: "как гром среди ясного неба", definition: "nouvelle qui tombe sans le moindre signe avant-coureur", type: "expression" },
  { terme: "витать в облаках", definition: "avoir la tête dans les rêves plutôt que dans les faits", type: "expression" },
  { terme: "выйти сухим из воды", definition: "se tirer d'une mauvaise passe sans en subir les suites", type: "expression" },
  { terme: "как снег на голову", definition: "surgir au moment le moins attendu (litt. comme la neige sur la tête)", type: "expression" },
  { terme: "мороз по коже", definition: "frisson de peur qui parcourt le corps (litt. le gel sur la peau)", type: "expression" },
  { terme: "лед тронулся", definition: "un blocage commence enfin à céder (litt. la glace s'est ébranlée)", type: "expression" },
  { terme: "капля камень точит", definition: "un petit effort répété finit par venir à bout d'un obstacle (litt. la goutte use la pierre)", type: "expression" },
  { terme: "за деревьями не видеть леса", definition: "s'arrêter aux détails et manquer l'ensemble", type: "expression" },
  { terme: "как ветром сдуло", definition: "disparaître d'un coup, sans laisser de trace", type: "expression" },
  { terme: "дыма без огня не бывает", definition: "une rumeur a toujours un fond de vrai (litt. pas de fumée sans feu)", type: "expression" },
  { terme: "держать нос по ветру", definition: "adapter sa conduite à ce qui arrange le mieux", type: "expression" },
  { terme: "играть с огнем", definition: "prendre un risque dont on connaît le danger", type: "expression" },
  { terme: "подлить масла в огонь", definition: "envenimer une dispute déjà vive (litt. verser de l'huile sur le feu)", type: "expression" },
  { terme: "в мутной воде рыбу ловить", definition: "tirer avantage d'une situation confuse", type: "expression" },
  { terme: "много воды утекло", definition: "bien du temps a passé depuis (litt. beaucoup d'eau s'est écoulée)", type: "expression" },
  { terme: "пройти огонь, воду и медные трубы", definition: "avoir traversé toutes sortes d'épreuves", type: "expression" },
  { terme: "после дождичка в четверг", definition: "à une échéance qui n'arrivera pas (litt. jeudi après la petite pluie)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-01-environnement.xlsx"));
