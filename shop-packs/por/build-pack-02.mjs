/**
 * Pack 2 — Voyage & transports (langue por).
 * Portugais européen, Acordo Ortográfico. Noms : article défini, qui indique le genre.
 * Verbes à l'infinitif, pronominaux avec le pronom à la suite.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a viagem", definition: "voyage", type: "" },
  { terme: "o viajante", definition: "personne qui voyage", type: "" },
  { terme: "a estadia", definition: "séjour dans un lieu", type: "" },
  { terme: "o destino", definition: "destination d'un voyage ; signifie aussi destin", type: "" },
  { terme: "o estrangeiro", definition: "l'étranger, les pays autres que le sien ; aussi une personne étrangère", type: "" },
  { terme: "o aeroporto", definition: "aéroport", type: "" },
  { terme: "o avião", definition: "avion", type: "" },
  { terme: "o voo", definition: "vol en avion", type: "" },
  { terme: "a companhia aérea", definition: "compagnie aérienne", type: "" },
  { terme: "o cartão de embarque", definition: "carte d'embarquement", type: "" },
  { terme: "a porta de embarque", definition: "porte d'embarquement", type: "" },
  { terme: "a hospedeira de bordo", definition: "hôtesse de l'air", type: "" },
  { terme: "o passageiro", definition: "passager d'un véhicule", type: "" },
  { terme: "a bagagem", definition: "ensemble des bagages (nom collectif au singulier)", type: "" },
  { terme: "a mala", definition: "valise ; faux ami : pas une malle", type: "" },
  { terme: "a bagagem de mão", definition: "bagage cabine", type: "" },
  { terme: "a mochila", definition: "sac à dos", type: "" },
  { terme: "o passaporte", definition: "passeport", type: "" },
  { terme: "o cartão de cidadão", definition: "carte nationale d'identité", type: "" },
  { terme: "a alfândega", definition: "douane", type: "" },
  { terme: "o visto", definition: "visa d'entrée dans un pays", type: "" },
  { terme: "o controlo de segurança", definition: "contrôle de sécurité à l'aéroport", type: "" },
  { terme: "a escala", definition: "escale au cours d'un trajet", type: "" },
  { terme: "o atraso", definition: "retard", type: "" },
  { terme: "o cancelamento", definition: "annulation d'un vol ou d'un train", type: "" },
  { terme: "a partida", definition: "départ ; aussi une partie de jeu", type: "" },
  { terme: "a chegada", definition: "arrivée", type: "" },
  { terme: "o comboio", definition: "train", type: "" },
  { terme: "a estação de comboios", definition: "gare ferroviaire", type: "" },
  { terme: "o cais", definition: "quai d'une gare ou d'un port", type: "" },
  { terme: "a carruagem", definition: "voiture d'un train, wagon de passagers", type: "" },
  { terme: "o bilhete", definition: "billet de transport ou de spectacle", type: "" },
  { terme: "o bilhete de ida e volta", definition: "billet aller-retour", type: "" },
  { terme: "a bilheteira", definition: "guichet où l'on achète les billets", type: "" },
  { terme: "o horário", definition: "horaire, tableau des départs", type: "" },
  { terme: "o revisor", definition: "contrôleur dans le train ; faux ami : pas un réviseur", type: "" },
  { terme: "o autocarro", definition: "bus, autocar", type: "" },
  { terme: "a paragem", definition: "arrêt de bus ou de tram", type: "" },
  { terme: "o elétrico", definition: "tramway ; faux ami : pas l'adjectif électrique", type: "" },
  { terme: "o metro", definition: "métro", type: "" },
  { terme: "o passe", definition: "abonnement mensuel de transport", type: "" },
  { terme: "o transbordo", definition: "correspondance, changement de ligne ou de véhicule", type: "" },
  { terme: "o aluguer de carros", definition: "location de voitures", type: "" },
  { terme: "a carta de condução", definition: "permis de conduire ; faux ami : carta veut dire lettre", type: "" },
  { terme: "a autoestrada", definition: "autoroute", type: "" },
  { terme: "a portagem", definition: "péage d'autoroute", type: "" },
  { terme: "a bomba de gasolina", definition: "station-service ; faux ami : pas une bombe", type: "" },
  { terme: "o engarrafamento", definition: "embouteillage", type: "" },
  { terme: "o cinto de segurança", definition: "ceinture de sécurité", type: "" },
  { terme: "o navio", definition: "grand bateau, navire", type: "" },
  { terme: "o porto", definition: "port maritime", type: "" },
  { terme: "o cruzeiro", definition: "croisière en bateau", type: "" },
  { terme: "o alojamento", definition: "hébergement pendant un séjour", type: "" },
  { terme: "a pousada de juventude", definition: "auberge de jeunesse", type: "" },
  { terme: "o parque de campismo", definition: "terrain de camping", type: "" },
  { terme: "a reserva", definition: "réservation ; aussi une réserve", type: "" },
  { terme: "a receção", definition: "réception d'un hôtel", type: "" },
  { terme: "o quarto duplo", definition: "chambre pour deux personnes", type: "" },
  { terme: "o guia turístico", definition: "guide touristique, en personne ou en livre", type: "" },
  { terme: "o mapa", definition: "carte géographique, plan", type: "" },
  { terme: "a recordação", definition: "souvenir rapporté de voyage, ou souvenir en mémoire", type: "" },
  { terme: "o fuso horário", definition: "fuseau horaire", type: "" },
  { terme: "o seguro de viagem", definition: "assurance voyage", type: "" },
  { terme: "atrasado", definition: "en retard", type: "" },
  { terme: "esgotado", definition: "complet, pour un vol ou un spectacle ; aussi épuisé", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "viajar", definition: "voyager", type: "" },
  { terme: "reservar", definition: "réserver une place ou une chambre", type: "" },
  { terme: "fazer as malas", definition: "faire ses valises", type: "" },
  { terme: "embarcar", definition: "monter à bord", type: "" },
  { terme: "descolar", definition: "décoller, pour un avion", type: "" },
  { terme: "aterrar", definition: "atterrir", type: "" },
  { terme: "apanhar o comboio", definition: "prendre le train", type: "" },
  { terme: "perder o autocarro", definition: "rater le bus", type: "" },
  { terme: "despachar a bagagem", definition: "enregistrer ses bagages ; faux ami : despachar n'est pas se dépêcher", type: "" },
  { terme: "alugar", definition: "louer une voiture ou un logement", type: "" },
  { terme: "conduzir", definition: "conduire un véhicule", type: "" },
  { terme: "hospedar-se", definition: "loger à l'hôtel ou chez quelqu'un", type: "" },
  { terme: "perder-se", definition: "se perdre, s'égarer", type: "" },
  { terme: "atrasar-se", definition: "prendre du retard", type: "" },
  { terme: "partir", definition: "partir ; faux ami : veut aussi dire casser", type: "" },
  // —— 20 expressions ——
  { terme: "ficar a ver navios", definition: "rester bredouille, voir ses espoirs déçus (litt. rester à regarder les navires)", type: "expression" },
  { terme: "quem vai ao mar perde o lugar", definition: "qui quitte sa place la perd (≈ qui va à la chasse perd sa place)", type: "expression" },
  { terme: "ir de vento em popa", definition: "avancer sans obstacle, prospérer (litt. aller vent en poupe)", type: "expression" },
  { terme: "estar no mesmo barco", definition: "partager la même situation difficile", type: "expression" },
  { terme: "remar contra a maré", definition: "lutter contre le courant dominant (litt. ramer contre la marée)", type: "expression" },
  { terme: "barco parado não faz viagem", definition: "qui ne tente rien n'a rien (litt. un bateau à l'arrêt ne voyage pas)", type: "expression" },
  { terme: "meter água", definition: "commettre une bévue, se tromper (litt. prendre l'eau)", type: "expression" },
  { terme: "perder o comboio", definition: "laisser passer une occasion, rater le coche (litt. rater le train)", type: "expression" },
  { terme: "apanhar o comboio em andamento", definition: "rejoindre un projet déjà lancé (litt. prendre le train en marche)", type: "expression" },
  { terme: "ver a luz ao fundo do túnel", definition: "entrevoir la fin d'une période difficile (litt. voir la lumière au bout du tunnel)", type: "expression" },
  { terme: "devagar se vai ao longe", definition: "la patience mène loin (≈ qui va lentement va loin)", type: "expression" },
  { terme: "mais vale tarde do que nunca", definition: "mieux vaut tard que jamais", type: "expression" },
  { terme: "fazer-se à estrada", definition: "prendre la route, se mettre en chemin", type: "expression" },
  { terme: "pôr-se a andar", definition: "s'en aller, déguerpir (litt. se mettre à marcher)", type: "expression" },
  { terme: "estar de malas aviadas", definition: "être sur le point de partir (litt. avoir ses valises prêtes)", type: "expression" },
  { terme: "ir num pé e vir noutro", definition: "faire l'aller-retour en un éclair (litt. aller sur un pied et revenir sur l'autre)", type: "expression" },
  { terme: "ficar pelo caminho", definition: "abandonner avant la fin, ne pas aboutir (litt. rester en chemin)", type: "expression" },
  { terme: "cair de paraquedas", definition: "débarquer quelque part sans y être préparé (litt. tomber en parachute)", type: "expression" },
  { terme: "andar com a casa às costas", definition: "déménager sans cesse, vivre en nomade (litt. porter sa maison sur le dos)", type: "expression" },
  { terme: "estar na reta final", definition: "être dans la dernière ligne droite", type: "expression" },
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
