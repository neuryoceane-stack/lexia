/**
 * Pack 9 — Technologie & sciences (langue rus).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "компьютер", definition: "ordinateur (m.)", type: "" },
  { terme: "ноутбук", definition: "ordinateur portable (m.)", type: "" },
  { terme: "смартфон", definition: "téléphone qui se connecte à internet (m.)", type: "" },
  { terme: "телефон", definition: "téléphone (m.)", type: "" },
  { terme: "экран", definition: "écran (m.)", type: "" },
  { terme: "клавиатура", definition: "clavier d'ordinateur (f.)", type: "" },
  { terme: "мышка", definition: "souris d'ordinateur ; l'animal se dit мышь (f.)", type: "" },
  { terme: "принтер", definition: "imprimante (m.)", type: "" },
  { terme: "файл", definition: "fichier informatique (m.)", type: "" },
  { terme: "папка", definition: "dossier qui range des fichiers (f.)", type: "" },
  { terme: "программа", definition: "logiciel ; à la télévision, le même mot désigne une émission (f.)", type: "" },
  { terme: "приложение", definition: "application installée sur un téléphone (n.)", type: "" },
  { terme: "интернет", definition: "réseau mondial qui relie les ordinateurs (m.)", type: "" },
  { terme: "сайт", definition: "site web (m.)", type: "" },
  { terme: "ссылка", definition: "lien qui mène à une page (f.)", type: "" },
  { terme: "браузер", definition: "logiciel qui affiche les pages web (m.)", type: "" },
  { terme: "пароль", definition: "mot de passe (m.)", type: "" },
  { terme: "пользователь", definition: "personne qui se sert d'un service numérique (m.)", type: "" },
  { terme: "поиск", definition: "recherche d'une information (m.)", type: "" },
  { terme: "сеть", definition: "réseau qui relie des appareils (f.)", type: "" },
  { terme: "сервер", definition: "machine qui fournit un service en ligne (m.)", type: "" },
  { terme: "данные", definition: "données traitées par un ordinateur (plur.)", type: "" },
  { terme: "обновление", definition: "mise à jour d'un logiciel (n.)", type: "" },
  { terme: "сбой", definition: "panne qui interrompt un appareil (m.)", type: "" },
  { terme: "вирус", definition: "programme nuisible ; en médecine, un agent infectieux (m.)", type: "" },
  { terme: "флешка", definition: "clé USB (f.)", type: "" },
  { terme: "зарядка", definition: "mise en charge d'une batterie ; aussi une gymnastique du matin (f.)", type: "" },
  { terme: "аккумулятор", definition: "batterie rechargeable (m.)", type: "" },
  { terme: "розетка", definition: "prise de courant (f.)", type: "" },
  { terme: "электричество", definition: "électricité (n.)", type: "" },
  { terme: "энергия", definition: "énergie (f.)", type: "" },
  { terme: "робот", definition: "robot (m.)", type: "" },
  { terme: "кнопка", definition: "bouton sur lequel on appuie (f.)", type: "" },
  { terme: "наушники", definition: "écouteurs (m., au pluriel)", type: "" },
  { terme: "колонка", definition: "enceinte qui diffuse le son (f.)", type: "" },
  { terme: "фотоаппарат", definition: "appareil photo (m.)", type: "" },
  { terme: "код", definition: "suite de signes qui commande une machine (m.)", type: "" },
  { terme: "программист", definition: "personne qui écrit des logiciels (m.)", type: "" },
  { terme: "устройство", definition: "appareil technique (n.)", type: "" },
  { terme: "наука", definition: "science, connaissance organisée (f.)", type: "" },
  { terme: "ученый", definition: "scientifique (m.)", type: "" },
  { terme: "лаборатория", definition: "laboratoire (f.)", type: "" },
  { terme: "эксперимент", definition: "expérience menée pour vérifier une idée (m.)", type: "" },
  { terme: "исследование", definition: "étude menée pour comprendre un phénomène (n.)", type: "" },
  { terme: "открытие", definition: "découverte (n.)", type: "" },
  { terme: "изобретение", definition: "invention (n.)", type: "" },
  { terme: "гипотеза", definition: "explication provisoire, encore à vérifier (f.)", type: "" },
  { terme: "теория", definition: "ensemble d'idées qui explique des faits (f.)", type: "" },
  { terme: "формула", definition: "formule qui résume une relation (f.)", type: "" },
  { terme: "вещество", definition: "substance (n.)", type: "" },
  { terme: "микроскоп", definition: "microscope (m.)", type: "" },
  { terme: "телескоп", definition: "télescope (m.)", type: "" },
  { terme: "линза", definition: "lentille (f.)", type: "" },
  { terme: "сила", definition: "force (f.)", type: "" },
  { terme: "масса", definition: "masse d'un objet (f.)", type: "" },
  { terme: "вес", definition: "poids d'un objet (m.)", type: "" },
  { terme: "объем", definition: "volume, place qu'occupe un corps (n.)", type: "" },
  { terme: "градус", definition: "degré, sur un thermomètre ou un angle (m.)", type: "" },
  { terme: "ток", definition: "courant électrique (m.)", type: "" },
  { terme: "спутник", definition: "satellite (m.)", type: "" },
  { terme: "планета", definition: "planète (f.)", type: "" },
  { terme: "звезда", definition: "étoile (f.)", type: "" },
  { terme: "космос", definition: "espace au-delà de l'atmosphère (m.)", type: "" },
  { terme: "луна", definition: "Lune, satellite de la Terre (f.)", type: "" },
  { terme: "образец", definition: "échantillon prélevé pour être étudié (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "подключать", definition: "brancher ou connecter un appareil (perf. : подключить)", type: "" },
  { terme: "скачивать", definition: "télécharger un fichier (perf. : скачать)", type: "" },
  { terme: "сохранять", definition: "enregistrer un fichier (perf. : сохранить)", type: "" },
  { terme: "копировать", definition: "copier un fichier ou un texte (perf. : скопировать)", type: "" },
  { terme: "искать", definition: "chercher (résultat : найти)", type: "" },
  { terme: "находить", definition: "trouver ce que l'on cherchait (perf. : найти)", type: "" },
  { terme: "нажимать", definition: "appuyer sur un bouton (perf. : нажать)", type: "" },
  { terme: "печатать", definition: "taper un texte ou l'imprimer (perf. : напечатать)", type: "" },
  { terme: "изобретать", definition: "inventer (perf. : изобрести)", type: "" },
  { terme: "исследовать", definition: "étudier un phénomène de façon méthodique (même forme au perfectif)", type: "" },
  { terme: "взвешивать", definition: "peser (perf. : взвесить)", type: "" },
  { terme: "нагревать", definition: "chauffer (perf. : нагреть)", type: "" },
  { terme: "обновлять", definition: "mettre un logiciel à jour (perf. : обновить)", type: "" },
  { terme: "заряжать", definition: "recharger une batterie (perf. : зарядить)", type: "" },
  { terme: "чинить", definition: "réparer un appareil (perf. : починить)", type: "" },
  // —— 20 expressions ——
  { terme: "изобретать велосипед", definition: "réinventer une solution qui existe déjà (litt. inventer le vélo)", type: "expression" },
  { terme: "как часы", definition: "fonctionner avec une régularité parfaite (litt. comme une horloge)", type: "expression" },
  { terme: "без сучка без задоринки", definition: "se passer sans le moindre accroc", type: "expression" },
  { terme: "довести до ума", definition: "mettre au point jusqu'à ce que cela fonctionne", type: "expression" },
  { terme: "методом тыка", definition: "avancer en tâtonnant, sans vraie méthode", type: "expression" },
  { terme: "тыкать пальцем в небо", definition: "répondre complètement au hasard", type: "expression" },
  { terme: "попасть в точку", definition: "tomber juste", type: "expression" },
  { terme: "ни в какие ворота не лезет", definition: "être absurde, ne pas tenir debout", type: "expression" },
  { terme: "ясно как день", definition: "être d'une clarté totale", type: "expression" },
  { terme: "темный лес", definition: "un sujet incompréhensible (litt. une forêt sombre)", type: "expression" },
  { terme: "азбучная истина", definition: "une évidence que tout le monde devrait savoir", type: "expression" },
  { terme: "время не ждет", definition: "il ne faut pas tarder, l'occasion passe", type: "expression" },
  { terme: "в мгновение ока", definition: "en un instant très bref (litt. en un clin d'œil)", type: "expression" },
  { terme: "до поры до времени", definition: "pour l'instant, sans que cela dure", type: "expression" },
  { terme: "идти в ногу со временем", definition: "rester adapté à l'époque", type: "expression" },
  { terme: "золотая середина", definition: "le point d'équilibre entre deux excès", type: "expression" },
  { terme: "семь раз отмерь, один раз отрежь", definition: "vérifier longuement avant d'agir pour de bon", type: "expression" },
  { terme: "не боги горшки обжигают", definition: "personne ne naît expert, le métier s'apprend", type: "expression" },
  { terme: "дело мастера боится", definition: "une personne habile vient à bout du travail", type: "expression" },
  { terme: "первая ласточка", definition: "le premier signe qu'un changement arrive", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-09-technologie-sciences.xlsx"));
