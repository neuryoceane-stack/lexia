/**
 * Pack 2 — Voyage & transports (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "samolot", definition: "avion de ligne (m.)", type: "" },
  { terme: "lotnisko", definition: "aéroport ou terrain d'aviation (n.)", type: "" },
  { terme: "lot", definition: "trajet en avion d'un aéroport à un autre (m.)", type: "" },
  { terme: "bilet", definition: "titre de transport ou d'entrée (m.)", type: "" },
  { terme: "rezerwacja", definition: "place ou chambre retenue à l'avance (ż.)", type: "" },
  { terme: "paszport", definition: "document d'identité pour passer les frontières (m.)", type: "" },
  { terme: "dowód osobisty", definition: "carte d'identité nationale (m.)", type: "" },
  { terme: "wiza", definition: "autorisation d'entrer dans un pays étranger (ż.)", type: "" },
  { terme: "cło", definition: "taxe payée à la frontière sur des marchandises (n.)", type: "" },
  { terme: "odprawa", definition: "formalités d'enregistrement avant l'embarquement (ż.)", type: "" },
  { terme: "kontrola paszportowa", definition: "vérification des papiers à la frontière (ż.)", type: "" },
  { terme: "bagaż", definition: "ensemble des valises d'un voyageur (m.)", type: "" },
  { terme: "walizka", definition: "grand sac rigide pour les affaires de voyage (ż.)", type: "" },
  { terme: "plecak", definition: "sac que l'on porte sur le dos (m.)", type: "" },
  { terme: "bagaż podręczny", definition: "petit bagage que l'on garde avec soi en cabine (m.)", type: "" },
  { terme: "peron", definition: "quai le long duquel s'arrête le train (m.)", type: "" },
  { terme: "dworzec", definition: "gare où l'on prend le train ou le car (m.)", type: "" },
  { terme: "pociąg", definition: "convoi qui roule sur des rails (m.)", type: "" },
  { terme: "tor", definition: "rails sur lesquels roule un train (m.)", type: "" },
  { terme: "przedział", definition: "petit compartiment fermé d'un wagon (m.)", type: "" },
  { terme: "wagon", definition: "voiture attelée à un train (m.)", type: "" },
  { terme: "rozkład jazdy", definition: "tableau des horaires de départ et d'arrivée (m.)", type: "" },
  { terme: "opóźnienie", definition: "temps de retard sur l'horaire prévu (n.)", type: "" },
  { terme: "przesiadka", definition: "changement de train ou de bus en cours de route (ż.)", type: "" },
  { terme: "połączenie", definition: "liaison entre deux villes ou deux transports (n.)", type: "" },
  { terme: "autobus", definition: "véhicule de transport urbain (m.)", type: "" },
  { terme: "przystanek", definition: "arrêt où montent les voyageurs (m.)", type: "" },
  { terme: "tramwaj", definition: "véhicule électrique qui roule dans la ville sur des rails (m.)", type: "" },
  { terme: "metro", definition: "train souterrain urbain (n.)", type: "" },
  { terme: "taksówka", definition: "voiture avec chauffeur que l'on paie à la course (ż.)", type: "" },
  { terme: "kierowca", definition: "personne qui conduit un véhicule (m.)", type: "" },
  { terme: "pasażer", definition: "voyageur transporté par un véhicule (m.)", type: "" },
  { terme: "konduktor", definition: "employé qui contrôle les billets dans un train (m.)", type: "" },
  { terme: "stewardesa", definition: "hôtesse de l'air (ż.)", type: "" },
  { terme: "pilot", definition: "personne qui commande un avion (m.)", type: "" },
  { terme: "załoga", definition: "équipage d'un avion ou d'un navire (ż.)", type: "" },
  { terme: "prom", definition: "bateau qui transporte des voitures et des passagers (m.)", type: "" },
  { terme: "statek", definition: "grand bateau pour la haute mer (m.)", type: "" },
  { terme: "port", definition: "lieu où les navires accostent (m.)", type: "" },
  { terme: "rejs", definition: "voyage ou croisière en bateau (m.)", type: "" },
  { terme: "kabina", definition: "petit espace aménagé à bord d'un bateau (ż.)", type: "" },
  { terme: "autostrada", definition: "route à péage réservée aux voitures rapides (ż.)", type: "" },
  { terme: "stacja benzynowa", definition: "endroit où l'on fait le plein d'essence (ż.)", type: "" },
  { terme: "paliwo", definition: "carburant d'un moteur (n.)", type: "" },
  { terme: "mapa", definition: "carte routière ou géographique (ż.)", type: "" },
  { terme: "nawigacja", definition: "système qui guide un conducteur par GPS (ż.)", type: "" },
  { terme: "prawo jazdy", definition: "permis de conduire (n.)", type: "" },
  { terme: "wypożyczalnia samochodów", definition: "agence qui loue des voitures (ż.)", type: "" },
  { terme: "hotel", definition: "établissement qui loue des chambres aux voyageurs (m.)", type: "" },
  { terme: "nocleg", definition: "endroit ou fait de passer la nuit en voyage (m.)", type: "" },
  { terme: "schronisko", definition: "auberge simple en montagne ou pour jeunes voyageurs (n.)", type: "" },
  { terme: "pokój hotelowy", definition: "chambre réservée dans un hôtel (m.)", type: "" },
  { terme: "kasa biletowa", definition: "guichet où l'on achète son billet (ż.)", type: "" },
  { terme: "ruch drogowy", definition: "circulation des véhicules sur la route (m.)", type: "" },
  { terme: "korek", definition: "embouteillage, mais aussi bouchon de bouteille (m.)", type: "" },
  { terme: "wypadek", definition: "accident de la route (m.)", type: "" },
  { terme: "mandat", definition: "amende pour une infraction routière, et non un mandat (m.)", type: "" },
  { terme: "wycieczka", definition: "sortie ou excursion de quelques heures ou jours (ż.)", type: "" },
  { terme: "turysta", definition: "personne qui voyage pour son plaisir (m.)", type: "" },
  { terme: "przewodnik", definition: "personne ou livre qui guide les visiteurs (m.)", type: "" },
  { terme: "pamiątka", definition: "objet rapporté d'un voyage en souvenir (ż.)", type: "" },
  { terme: "zwiedzanie", definition: "visite des curiosités d'un lieu (n.)", type: "" },
  { terme: "podróż", definition: "déplacement vers un endroit éloigné (ż.)", type: "" },
  { terme: "wyjazd", definition: "départ pour un séjour ailleurs (m.)", type: "" },
  { terme: "przyjazd", definition: "arrivée à destination (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "podróżować", definition: "se déplacer loin de chez soi", type: "" },
  { terme: "rezerwować", definition: "retenir une place à l'avance (dokonany : zarezerwować)", type: "" },
  { terme: "odprawiać się", definition: "faire enregistrer ses bagages avant le départ (dokonany : odprawić się)", type: "" },
  { terme: "wsiadać", definition: "monter dans un véhicule (dokonany : wsiąść)", type: "" },
  { terme: "wysiadać", definition: "descendre d'un véhicule (dokonany : wysiąść)", type: "" },
  { terme: "przesiadać się", definition: "changer de train ou de bus (dokonany : przesiąść się)", type: "" },
  { terme: "spóźniać się", definition: "arriver après l'heure prévue (dokonany : spóźnić się)", type: "" },
  { terme: "odwoływać", definition: "annuler un vol ou un train prévu (dokonany : odwołać)", type: "" },
  { terme: "lądować", definition: "se poser au sol, pour un avion (dokonany : wylądować)", type: "" },
  { terme: "startować", definition: "décoller de la piste, pour un avion (dokonany : wystartować)", type: "" },
  { terme: "pakować się", definition: "préparer sa valise (dokonany : spakować się)", type: "" },
  { terme: "zwiedzać", definition: "découvrir les sites d'une ville ou d'un pays (dokonany : zwiedzić)", type: "" },
  { terme: "wynajmować", definition: "louer une voiture ou un logement (dokonany : wynająć)", type: "" },
  { terme: "gubić się", definition: "perdre son chemin (dokonany : zgubić się)", type: "" },
  { terme: "tankować", definition: "remplir le réservoir de carburant (dokonany : zatankować)", type: "" },
  // —— 20 expressions ——
  { terme: "wszystkie drogi prowadzą do Rzymu", definition: "on peut atteindre un même but par bien des chemins (litt. toutes les routes mènent à Rome)", type: "expression" },
  { terme: "podróże kształcą", definition: "voyager ouvre l'esprit et apprend beaucoup", type: "expression" },
  { terme: "ruszyć w świat", definition: "quitter son pays ou son foyer pour tenter sa chance (litt. partir dans le monde)", type: "expression" },
  { terme: "jechać na jednym wózku", definition: "partager le même sort que d'autres (litt. rouler sur un même chariot)", type: "expression" },
  { terme: "gdzie pieprz rośnie", definition: "très loin, dans un lieu perdu (litt. là où pousse le poivre)", type: "expression" },
  { terme: "gdzie diabeł mówi dobranoc", definition: "dans un endroit isolé, au bout du monde (litt. là où le diable dit bonne nuit)", type: "expression" },
  { terme: "na końcu świata", definition: "à une distance démesurée, tout au loin (litt. au bout du monde)", type: "expression" },
  { terme: "łapać autostop", definition: "demander un lift à des automobilistes sur la route (litt. attraper l'autostop)", type: "expression" },
  { terme: "wyjść na prostą", definition: "sortir d'une période difficile et retrouver une vie stable (litt. revenir sur la ligne droite)", type: "expression" },
  { terme: "działać jak w zegarku", definition: "fonctionner sans aucun accroc (litt. marcher comme dans une montre)", type: "expression" },
  { terme: "stać na rozdrożu", definition: "hésiter devant un choix important (litt. se tenir à la croisée des chemins)", type: "expression" },
  { terme: "ostatnia prosta", definition: "dernière étape avant d'atteindre le but (litt. la dernière ligne droite)", type: "expression" },
  { terme: "ten pociąg już odjechał", definition: "il est trop tard, l'occasion est perdue (litt. ce train est déjà parti)", type: "expression" },
  { terme: "albo na wozie, albo pod wozem", definition: "réussir ou tout perdre, sans demi-mesure (litt. ou sur le chariot, ou sous le chariot)", type: "expression" },
  { terme: "brać nogi za pas", definition: "s'enfuir à toutes jambes (litt. prendre ses jambes à sa ceinture)", type: "expression" },
  { terme: "gonić w piętkę", definition: "perdre le fil, raisonner à faux sous la fatigue ou la pression (litt. courir vers le talon, à contre-pied du bon sens)", type: "expression" },
  { terme: "iść po omacku", definition: "avancer à tâtons, sans savoir où l'on va (litt. marcher à l'aveuglette)", type: "expression" },
  { terme: "droga przez mękę", definition: "parcours semé d'épreuves et de souffrances (litt. chemin à travers le supplice)", type: "expression" },
  { terme: "kto pyta, nie błądzi", definition: "demander son chemin évite de se perdre (litt. qui demande ne s'égare pas)", type: "expression" },
  { terme: "Rzym nie od razu zbudowano", definition: "les grandes choses demandent du temps (litt. Rome ne s'est pas bâtie en un jour)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-02-voyage-transports.xlsx"));
