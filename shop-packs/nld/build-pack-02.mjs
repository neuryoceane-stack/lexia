/**
 * Pack 2 — Voyage & transports (langue nld).
 * Néerlandais NL, articles de/het, verbes séparables signalés.
 * Focus aéroport, train, réservation, douane ; pas de termes réservés au pack ville.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "de instapkaart", definition: "carte d'embarquement", type: "" },
  { terme: "de bagageafhandeling", definition: "traitement des bagages à l'aéroport", type: "" },
  { terme: "de tussenstop", definition: "escale", type: "" },
  { terme: "de overstaptijd", definition: "délai pour changer de train ou d'avion", type: "" },
  { terme: "de bagage", definition: "bagages", type: "" },
  { terme: "de koffer", definition: "valise", type: "" },
  { terme: "het vertrek", definition: "départ d'un avion ou d'un train", type: "" },
  { terme: "de aankomst", definition: "arrivée", type: "" },
  { terme: "het vervoersbewijs", definition: "titre de transport", type: "" },
  { terme: "de reiziger", definition: "voyageur, passager", type: "" },
  { terme: "de aansluitende vlucht", definition: "vol de correspondance", type: "" },
  { terme: "de rechtstreekse vlucht", definition: "vol sans escale", type: "" },
  { terme: "het vliegtuig", definition: "avion", type: "" },
  { terme: "de vlucht", definition: "vol d'avion", type: "" },
  { terme: "het kaartje", definition: "billet de transport, ticket", type: "" },
  { terme: "de overboeking", definition: "surréservation", type: "" },
  { terme: "de no-show", definition: "passager absent malgré sa réservation", type: "" },
  { terme: "de incheckbalie", definition: "comptoir d'enregistrement", type: "" },
  { terme: "de instapgate", definition: "porte d'embarquement", type: "" },
  { terme: "de startbaan", definition: "piste de décollage", type: "" },
  { terme: "de douaneaangifte", definition: "déclaration en douane", type: "" },
  { terme: "douanevrij", definition: "hors taxes, exempt de droits", type: "" },
  { terme: "de paspoortcontrole", definition: "contrôle des passeports", type: "" },
  { terme: "de visumvrijstelling", definition: "entrée sans visa", type: "" },
  { terme: "het reisadvies", definition: "avis officiel déconseillant un pays", type: "" },
  { terme: "de georganiseerde reis", definition: "voyage organisé par une agence", type: "" },
  { terme: "de retour", definition: "trajet retour, aller-retour selon le contexte", type: "" },
  { terme: "de enkele reis", definition: "trajet aller simple", type: "" },
  { terme: "het spitsuur", definition: "heures de pointe", type: "" },
  { terme: "de pendelbus", definition: "navette", type: "" },
  { terme: "de huurauto", definition: "voiture de location", type: "" },
  { terme: "de vluchtstrook", definition: "bande d'arrêt d'urgence", type: "" },
  { terme: "de tol", definition: "péage", type: "" },
  { terme: "het perron", definition: "quai de gare où monte le train", type: "" },
  { terme: "de hogesnelheidstrein", definition: "train à grande vitesse", type: "" },
  { terme: "de slaapwagon", definition: "voiture-couchettes", type: "" },
  { terme: "de veerboot", definition: "ferry", type: "" },
  { terme: "het cruiseschip", definition: "paquebot de croisière", type: "" },
  { terme: "de terminal", definition: "aérogare", type: "" },
  { terme: "de handbagage", definition: "bagage cabine", type: "" },
  { terme: "de ruimbagage", definition: "bagage enregistré en soute", type: "" },
  { terme: "de plaatsreservering", definition: "réservation d'un siège", type: "" },
  { terme: "de gangpadstoel", definition: "siège côté couloir", type: "" },
  { terme: "de raamplaats", definition: "siège côté hublot", type: "" },
  { terme: "de aansluiting", definition: "correspondance entre deux transports", type: "" },
  { terme: "de vertraging", definition: "retard d'un train ou d'un avion", type: "" },
  { terme: "de annuleringskosten", definition: "frais d'annulation", type: "" },
  { terme: "de reisverzekering", definition: "assurance voyage", type: "" },
  { terme: "de jetlag", definition: "fatigue due au décalage horaire", type: "" },
  { terme: "het wisselkantoor", definition: "bureau de change", type: "" },
  { terme: "het internationaal rijbewijs", definition: "permis de conduire international", type: "" },
  { terme: "de file", definition: "embouteillage", type: "" },
  { terme: "de omleiding", definition: "déviation routière imposée", type: "" },
  { terme: "het retourtje", definition: "billet aller-retour, petit trajet retour", type: "" },
  { terme: "de dienstregeling", definition: "horaires des trains", type: "" },
  { terme: "het bureau voor gevonden voorwerpen", definition: "service des objets trouvés", type: "" },
  { terme: "de bagagekluis", definition: "consigne à bagages", type: "" },
  { terme: "de bagageband", definition: "tapis livreur de bagages à l'arrivée", type: "" },
  { terme: "de bagagevrijstelling", definition: "franchise bagages incluse dans le billet", type: "" },
  { terme: "de wachtlijst", definition: "liste d'attente", type: "" },
  { terme: "het paspoort", definition: "passeport", type: "" },
  { terme: "de luchthaven", definition: "aéroport", type: "" },
  { terme: "de trein", definition: "train", type: "" },
  { terme: "de douane", definition: "service des contrôles à la frontière", type: "" },
  { terme: "de reservering", definition: "réservation d'un billet ou d'une place", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "vertrekken", definition: "quitter un lieu, partir", type: "" },
  { terme: "opstijgen", definition: "décoller ; verbe séparable : op + stijgen", type: "" },
  { terme: "landen", definition: "atterrir, toucher la piste", type: "" },
  { terme: "inchecken", definition: "s'enregistrer à l'aéroport ; verbe séparable : in + checken", type: "" },
  { terme: "stoppen", definition: "s'arrêter, pour un véhicule", type: "" },
  { terme: "afzetten", definition: "déposer quelqu'un en chemin ; verbe séparable : af + zetten", type: "" },
  { terme: "ophalen", definition: "aller chercher quelqu'un ; verbe séparable : op + halen", type: "" },
  { terme: "aan boord gaan", definition: "monter à bord d'un avion ou d'un bateau", type: "" },
  { terme: "van boord gaan", definition: "descendre d'un avion ou d'un bateau", type: "" },
  { terme: "tanken", definition: "faire le plein de carburant", type: "" },
  { terme: "overstappen", definition: "changer de train ou d'avion ; verbe séparable : over + stappen", type: "" },
  { terme: "terugkomen van een reis", definition: "rentrer d'un déplacement", type: "" },
  { terme: "de veiligheidsgordel omdoen", definition: "attacher sa ceinture de sécurité ; verbe séparable : om + doen", type: "" },
  { terme: "te laat zijn", definition: "avoir du retard", type: "" },
  { terme: "op reis gaan", definition: "partir en voyage ; verbe séparable : op + gaan", type: "" },
  // —— 20 expressions ——
  { terme: "de trein missen", definition: "laisser passer une occasion (litt. manquer le train)", type: "expression" },
  { terme: "voor een tweesprong staan", definition: "être face à un choix décisif (litt. se trouver à un carrefour)", type: "expression" },
  { terme: "voor de wind gaan", definition: "avoir le vent en poupe, réussir (litt. aller vent arrière)", type: "expression" },
  { terme: "op het nippertje", definition: "juste à temps, au dernier moment", type: "expression" },
  { terme: "van het kastje naar de muur gestuurd worden", definition: "être renvoyé de bureau en bureau (litt. du placard au mur)", type: "expression" },
  { terme: "alle wegen leiden naar Rome", definition: "plusieurs chemins mènent au même but", type: "expression" },
  { terme: "de benen nemen", definition: "filer précipitamment (litt. prendre les jambes)", type: "expression" },
  { terme: "Oost west thuis best", definition: "nulle part on ne se sent mieux que chez soi", type: "expression" },
  { terme: "buiten de gebaande paden", definition: "hors des sentiers battus", type: "expression" },
  { terme: "met de noorderzon vertrokken zijn", definition: "être parti sans laisser d'adresse, disparaître", type: "expression" },
  { terme: "op eigen houtje", definition: "tout seul, sans aide ni guide", type: "expression" },
  { terme: "met de deur in huis vallen", definition: "aller droit au fait sans préambule", type: "expression" },
  { terme: "haastige spoed is zelden goed", definition: "aller trop vite mène souvent à des erreurs", type: "expression" },
  { terme: "met man en muis verdwijnen", definition: "disparaître complètement, sans laisser de trace", type: "expression" },
  { terme: "waar een wil is is een weg", definition: "la volonté trouve toujours un moyen d'agir", type: "expression" },
  { terme: "op zijn plaats zetten", definition: "remettre quelqu'un à sa place (litt. le mettre à sa place)", type: "expression" },
  { terme: "achter de feiten aanlopen", definition: "être toujours en retard sur les événements", type: "expression" },
  { terme: "het hoogste woord hebben", definition: "dominer la conversation, avoir le dernier mot", type: "expression" },
  { terme: "de beste stuurlui staan aan wal", definition: "tout le monde donne des conseils quand ce n'est pas à lui d'agir (litt. les meilleurs pilotes restent sur le quai)", type: "expression" },
  { terme: "aan het einde van de rit", definition: "au bout du compte, quand tout est terminé", type: "expression" },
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