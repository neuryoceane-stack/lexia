/**
 * Pack 16 — Ville & orientation (langue nld).
 * Néerlandais NL, articles de/het, verbes séparables signalés.
 * Focus urbain : rues, directions, OV ; pas de voyage longue distance (pack 02).
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "de stad", definition: "ville", type: "" },
  { terme: "het dorp", definition: "village", type: "" },
  { terme: "de straat", definition: "rue", type: "" },
  { terme: "de weg", definition: "route, voie de circulation", type: "" },
  { terme: "het plein", definition: "place publique", type: "" },
  { terme: "het steegje", definition: "ruelle", type: "" },
  { terme: "het kruispunt", definition: "carrefour", type: "" },
  { terme: "het verkeerslicht", definition: "feu de signalisation", type: "" },
  { terme: "het trottoir", definition: "trottoir", type: "" },
  { terme: "de hoek", definition: "coin de rue", type: "" },
  { terme: "rechtsaf", definition: "à droite, en tournant", type: "" },
  { terme: "linksaf", definition: "à gauche, en tournant", type: "" },
  { terme: "rechtdoor", definition: "tout droit", type: "" },
  { terme: "tegenover", definition: "en face", type: "" },
  { terme: "de binnenstad", definition: "centre-ville historique", type: "" },
  { terme: "de buitenwijk", definition: "banlieue, périphérie urbaine", type: "" },
  { terme: "de wijk", definition: "quartier", type: "" },
  { terme: "het adres", definition: "adresse", type: "" },
  { terme: "het huisnummer", definition: "numéro dans la rue", type: "" },
  { terme: "de voordeur", definition: "porte d'entrée d'un immeuble", type: "" },
  { terme: "de plattegrond", definition: "plan d'une ville", type: "" },
  { terme: "het kompas", definition: "boussole", type: "" },
  { terme: "de bus", definition: "bus urbain ou interurbain court", type: "" },
  { terme: "de tram", definition: "tramway", type: "" },
  { terme: "de metro", definition: "métro", type: "" },
  { terme: "de halte", definition: "arrêt de bus ou de tram", type: "" },
  { terme: "het eindpunt", definition: "terminus", type: "" },
  { terme: "het ov-abonnement", definition: "abonnement de transports en commun", type: "" },
  { terme: "de bushok", definition: "abribus", type: "" },
  { terme: "de rijrichting", definition: "sens de circulation", type: "" },
  { terme: "de rotonde", definition: "rond-point", type: "" },
  { terme: "de onderdoorgang", definition: "passage souterrain pour piétons", type: "" },
  { terme: "de tunnel", definition: "tunnel routier ou ferroviaire urbain", type: "" },
  { terme: "de brug", definition: "pont", type: "" },
  { terme: "de ringweg", definition: "rocade urbaine", type: "" },
  { terme: "de parkeerplaats", definition: "place de parking", type: "" },
  { terme: "het parkeerverbod", definition: "stationnement interdit", type: "" },
  { terme: "de verkeersagent", definition: "agent de la circulation", type: "" },
  { terme: "de voetganger", definition: "piéton", type: "" },
  { terme: "de zebrapad", definition: "passage piéton", type: "" },
  { terme: "het stadhuis", definition: "hôtel de ville", type: "" },
  { terme: "de fontein", definition: "fontaine", type: "" },
  { terme: "de toren", definition: "tour d'une église ou d'un monument", type: "" },
  { terme: "de klokkentoren", definition: "clocher", type: "" },
  { terme: "de etalage", definition: "vitrine d'un magasin", type: "" },
  { terme: "het uithangbord", definition: "enseigne d'un commerce", type: "" },
  { terme: "het verkeersbord", definition: "panneau de signalisation routière", type: "" },
  { terme: "de bewegwijzering", definition: "signalisation directionnelle", type: "" },
  { terme: "het winkelcentrum", definition: "centre commercial", type: "" },
  { terme: "het station", definition: "gare urbaine ou régionale", type: "" },
  { terme: "het verkeer", definition: "circulation des véhicules en ville", type: "" },
  { terme: "de claxon", definition: "klaxon", type: "" },
  { terme: "de fiets", definition: "vélo", type: "" },
  { terme: "de brommer", definition: "scooter", type: "" },
  { terme: "de helm", definition: "casque", type: "" },
  { terme: "de rijbaan", definition: "voie de circulation", type: "" },
  { terme: "het huizenblok", definition: "îlot d'immeubles", type: "" },
  { terme: "het flatgebouw", definition: "immeuble d'appartements", type: "" },
  { terme: "de verdieping", definition: "étage d'un bâtiment", type: "" },
  { terme: "het trappenhuis", definition: "cage d'escalier d'un immeuble", type: "" },
  { terme: "de nooddeur", definition: "porte de secours", type: "" },
  { terme: "de binnenplaats", definition: "cour intérieure", type: "" },
  { terme: "het balkon", definition: "balcon", type: "" },
  { terme: "de uitgang", definition: "sortie ; faux ami : une sortie au sens excursion se dit uitstapje", type: "" },
  { terme: "de gemeenteraad", definition: "conseil municipal ; faux ami : un conseil au sens avis se dit advies of raad in ander context", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "rechtsaf slaan", definition: "tourner à droite", type: "" },
  { terme: "linksaf slaan", definition: "tourner à gauche", type: "" },
  { terme: "rechtdoor gaan", definition: "aller tout droit", type: "" },
  { terme: "oversteken", definition: "traverser une rue", type: "" },
  { terme: "verdwalen", definition: "se perdre dans une ville", type: "" },
  { terme: "de weg vragen", definition: "demander son chemin", type: "" },
  { terme: "wonen", definition: "habiter", type: "" },
  { terme: "bereiken", definition: "rejoindre un lieu", type: "" },
  { terme: "de trap oplopen", definition: "monter les escaliers ; verbe séparable : op + lopen", type: "" },
  { terme: "uit de bus stappen", definition: "descendre du bus ; verbe séparable : uit + stappen", type: "" },
  { terme: "de metro nemen", definition: "prendre le métro", type: "" },
  { terme: "het kaartje inchecken", definition: "valider un titre de transport", type: "" },
  { terme: "zich orienteren", definition: "s'orienter", type: "" },
  { terme: "de straat inslaan", definition: "s'engager dans une rue ; verbe séparable : in + slaan", type: "" },
  { terme: "uitkomen op", definition: "déboucher sur une place ou une rue ; verbe séparable : uit + komen", type: "" },
  // —— 20 expressions ——
  { terme: "de weg kwijt zijn", definition: "ne plus savoir où l'on est ni où aller", type: "expression" },
  { terme: "kennen als zijn broekzak", definition: "connaître un lieu sur le bout des doigts", type: "expression" },
  { terme: "op een steenworp afstand", definition: "à deux pas", type: "expression" },
  { terme: "om de hoek", definition: "au coin de la rue, tout proche", type: "expression" },
  { terme: "op het goede spoor zitten", definition: "être sur la bonne voie", type: "expression" },
  { terme: "rondjes draaien", definition: "tourner en rond sans avancer vers sa destination", type: "expression" },
  { terme: "verdrinken in een glas water", definition: "se perdre dans un détail minuscule (litt. se noyer dans un verre d'eau)", type: "expression" },
  { terme: "aan de andere kant van de wereld", definition: "à l'autre bout du monde", type: "expression" },
  { terme: "recht door zee", definition: "aller droit au but, sans détour ni hésitation", type: "expression" },
  { terme: "het eind is in zicht", definition: "être tout près d'atteindre son but", type: "expression" },
  { terme: "om de hoek kijken", definition: "voir venir une amélioration", type: "expression" },
  { terme: "het hoofd koel houden", definition: "rester calme et lucide en situation tendue", type: "expression" },
  { terme: "de deur voor iemands neus dichtgooien", definition: "fermer la porte au nez de quelqu'un", type: "expression" },
  { terme: "op de juiste deur kloppen", definition: "s'adresser à la bonne personne", type: "expression" },
  { terme: "Rome is niet op één dag gebouwd", definition: "Rome ne s'est pas faite en un jour", type: "expression" },
  { terme: "in een doodlopende steeg zitten", definition: "être dans une impasse", type: "expression" },
  { terme: "van Pontius naar Pilatus gestuurd worden", definition: "être renvoyé d'un bureau à l'autre sans solution (litt. de Ponce Pilate à Pilate)", type: "expression" },
  { terme: "zijn neus volgen", definition: "suivre son intuition pour trouver un chemin (litt. suivre son nez)", type: "expression" },
  { terme: "geen raad weten", definition: "ne plus savoir que faire ; faux ami : raad ici veut dire conseil", type: "expression" },
  { terme: "open deuren intrappen", definition: "dire une évidence (litt. enfoncer des portes ouvertes)", type: "expression" },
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