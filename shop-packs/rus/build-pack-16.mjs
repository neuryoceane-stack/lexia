/**
 * Pack 16 — Ville & orientation (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "город", definition: "ville (m.)", type: "" },
  { terme: "деревня", definition: "village (f.)", type: "" },
  { terme: "район", definition: "quartier ; un appartement se dit квартира (m.)", type: "" },
  { terme: "центр", definition: "centre d'une ville (m.)", type: "" },
  { terme: "окраина", definition: "périphérie d'une ville (f.)", type: "" },
  { terme: "улица", definition: "rue (f.)", type: "" },
  { terme: "переулок", definition: "ruelle (m.)", type: "" },
  { terme: "проспект", definition: "large avenue, et non un prospectus (m.)", type: "" },
  { terme: "площадь", definition: "place publique (f.)", type: "" },
  { terme: "тротуар", definition: "trottoir (m.)", type: "" },
  { terme: "переход", definition: "passage pour traverser la rue (m.)", type: "" },
  { terme: "светофор", definition: "feu de signalisation (m.)", type: "" },
  { terme: "перекресток", definition: "carrefour (m.)", type: "" },
  { terme: "поворот", definition: "tournant (m.)", type: "" },
  { terme: "угол", definition: "coin de rue (m.)", type: "" },
  { terme: "направление", definition: "direction vers laquelle on va (n.)", type: "" },
  { terme: "север", definition: "nord (m.)", type: "" },
  { terme: "юг", definition: "sud (m.)", type: "" },
  { terme: "запад", definition: "ouest (m.)", type: "" },
  { terme: "восток", definition: "est, point cardinal (m.)", type: "" },
  { terme: "схема", definition: "plan simplifié d'un lieu (f.)", type: "" },
  { terme: "указатель", definition: "panneau qui indique une direction (m.)", type: "" },
  { terme: "квартал", definition: "pâté de maisons (m.)", type: "" },
  { terme: "парк", definition: "parc public (m.)", type: "" },
  { terme: "сквер", definition: "petit jardin public au coin d'une rue (m.)", type: "" },
  { terme: "фонтан", definition: "fontaine (m.)", type: "" },
  { terme: "скамейка", definition: "banc public (f.)", type: "" },
  { terme: "фонарь", definition: "réverbère (m.)", type: "" },
  { terme: "пробка", definition: "embouteillage ; le même mot désigne un bouchon (f.)", type: "" },
  { terme: "пешеход", definition: "piéton (m.)", type: "" },
  { terme: "автобус", definition: "bus (m.)", type: "" },
  { terme: "трамвай", definition: "tramway (m.)", type: "" },
  { terme: "метро", definition: "métro (n.)", type: "" },
  { terme: "маршрутка", definition: "minibus qui suit une ligne urbaine (f.)", type: "" },
  { terme: "остановка", definition: "arrêt de bus ou de tram (f.)", type: "" },
  { terme: "такси", definition: "taxi (n.)", type: "" },
  { terme: "стоянка", definition: "parking (f.)", type: "" },
  { terme: "мост", definition: "pont (m.)", type: "" },
  { terme: "набережная", definition: "berge aménagée le long de l'eau (f.)", type: "" },
  { terme: "туннель", definition: "tunnel (m.)", type: "" },
  { terme: "знак", definition: "panneau du code de la route (m.)", type: "" },
  { terme: "зебра", definition: "passage piéton zébré ; aussi l'animal (f.)", type: "" },
  { terme: "толпа", definition: "foule (f.)", type: "" },
  { terme: "прохожий", definition: "passant (m.)", type: "" },
  { terme: "житель", definition: "habitant d'un lieu (m.)", type: "" },
  { terme: "пригород", definition: "banlieue (m.)", type: "" },
  { terme: "крыша", definition: "toit (f.)", type: "" },
  { terme: "калитка", definition: "portillon (f.)", type: "" },
  { terme: "киоск", definition: "kiosque (m.)", type: "" },
  { terme: "витрина", definition: "vitrine d'un magasin (f.)", type: "" },
  { terme: "вывеска", definition: "enseigne au-dessus d'une boutique (f.)", type: "" },
  { terme: "мэрия", definition: "mairie (f.)", type: "" },
  { terme: "церковь", definition: "église (f.)", type: "" },
  { terme: "площадка", definition: "aire de jeux (f.)", type: "" },
  { terme: "ориентир", definition: "point de repère (m.)", type: "" },
  { terme: "дорога", definition: "route (f.)", type: "" },
  { terme: "шоссе", definition: "voie rapide (n.)", type: "" },
  { terme: "тупик", definition: "impasse (m.)", type: "" },
  { terme: "вход", definition: "entrée d'un lieu (m.)", type: "" },
  { terme: "выход", definition: "sortie d'un lieu (m.)", type: "" },
  { terme: "направо", definition: "vers la droite", type: "" },
  { terme: "налево", definition: "vers la gauche", type: "" },
  { terme: "прямо", definition: "tout droit", type: "" },
  { terme: "рядом", definition: "tout à côté", type: "" },
  { terme: "напротив", definition: "en face", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "идти", definition: "aller à pied dans une direction (perf. : пойти) ; l'habitude se dit ходить", type: "" },
  { terme: "ходить", definition: "aller à pied de façon habituelle", type: "" },
  { terme: "переходить", definition: "traverser une rue (perf. : перейти)", type: "" },
  { terme: "поворачивать", definition: "tourner à un carrefour (perf. : повернуть)", type: "" },
  { terme: "ориентироваться", definition: "se repérer (perf. : сориентироваться)", type: "" },
  { terme: "показывать", definition: "montrer le chemin (perf. : показать)", type: "" },
  { terme: "добираться", definition: "réussir à atteindre un lieu (perf. : добраться)", type: "" },
  { terme: "ездить", definition: "se déplacer en véhicule de façon habituelle (durée : поездить)", type: "" },
  { terme: "выходить", definition: "sortir, ou descendre d'un transport (perf. : выйти)", type: "" },
  { terme: "входить", definition: "entrer dans un lieu (perf. : войти)", type: "" },
  { terme: "ждать", definition: "attendre (perf. : подождать)", type: "" },
  { terme: "стоять", definition: "être debout, ou être à l'arrêt (durée : постоять)", type: "" },
  { terme: "обходить", definition: "contourner un obstacle (perf. : обойти)", type: "" },
  { terme: "парковаться", definition: "se garer (perf. : припарковаться)", type: "" },
  { terme: "пропускать", definition: "laisser passer quelqu'un (perf. : пропустить)", type: "" },
  // —— 20 expressions ——
  { terme: "за тридевять земель", definition: "très loin, au bout du monde", type: "expression" },
  { terme: "у черта на куличках", definition: "dans un endroit perdu où personne ne va", type: "expression" },
  { terme: "как в воду канул", definition: "disparaître sans laisser la moindre trace", type: "expression" },
  { terme: "пуститься наутек", definition: "prendre la fuite", type: "expression" },
  { terme: "ни с места", definition: "ne plus bouger d'un pouce", type: "expression" },
  { terme: "на каждом шагу", definition: "partout, à chaque pas", type: "expression" },
  { terme: "в двух шагах", definition: "tout près d'ici", type: "expression" },
  { terme: "рукой подать", definition: "si près qu'on pourrait presque toucher (litt. à tendre la main)", type: "expression" },
  { terme: "куда глаза глядят", definition: "partir au hasard, sans destination", type: "expression" },
  { terme: "перейти дорогу", definition: "contrecarrer quelqu'un (litt. lui couper la route)", type: "expression" },
  { terme: "сжечь мосты", definition: "rendre tout retour impossible", type: "expression" },
  { terme: "на перепутье", definition: "au moment où il faut choisir une direction", type: "expression" },
  { terme: "катиться под гору", definition: "aller de mal en pis (litt. dévaler la pente)", type: "expression" },
  { terme: "идти в гору", definition: "progresser, être en hausse", type: "expression" },
  { terme: "биться головой о стену", definition: "s'obstiner contre un obstacle infranchissable", type: "expression" },
  { terme: "между двух огней", definition: "être pris entre deux camps opposés", type: "expression" },
  { terme: "из огня да в полымя", definition: "échapper à un mal pour tomber dans un pire", type: "expression" },
  { terme: "лицом к лицу", definition: "se retrouver face à face", type: "expression" },
  { terme: "сбиться с пути", definition: "quitter le droit chemin", type: "expression" },
  { terme: "зеленая улица", definition: "voie libre donnée à un projet", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-16-ville-orientation.xlsx"));
