/**
 * Pack 4 — Médias & réseaux sociaux (langue nld).
 * Néerlandais standard (Pays-Bas), Woordenlijst. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "de pers", definition: "presse écrite et audiovisuelle", type: "" },
  { terme: "de krant", definition: "journal imprimé ou numérique", type: "" },
  { terme: "het dagblad", definition: "quotidien d'information", type: "" },
  { terme: "het weekblad", definition: "hebdomadaire", type: "" },
  { terme: "het tijdschrift", definition: "magazine illustré", type: "" },
  { terme: "de journalist", definition: "journaliste", type: "" },
  { terme: "de verslaggever", definition: "reporter envoyé sur le terrain", type: "" },
  { terme: "het verslag", definition: "reportage, compte rendu", type: "" },
  { terme: "het nieuws", definition: "informations sur les faits récents", type: "" },
  { terme: "het laatste nieuws", definition: "informations de dernière minute", type: "" },
  { terme: "het journaal", definition: "journal télévisé", type: "" },
  { terme: "de kop", definition: "gros titre en une", type: "" },
  { terme: "de voorpagina", definition: "première page d'un journal, la une", type: "" },
  { terme: "het redactioneel commentaar", definition: "éditorial qui engage la rédaction", type: "" },
  { terme: "de columnist", definition: "auteur d'une chronique régulière", type: "" },
  { terme: "de correspondent", definition: "journaliste en poste à l'étranger", type: "" },
  { terme: "de bron", definition: "source d'une information", type: "" },
  { terme: "het persbureau", definition: "agence de presse", type: "" },
  { terme: "de live-uitzending", definition: "diffusion en direct", type: "" },
  { terme: "het tv-kanaal", definition: "chaîne de télévision", type: "" },
  { terme: "de radiozender", definition: "station de radio", type: "" },
  { terme: "de luisteraar", definition: "auditeur d'une émission radio", type: "" },
  { terme: "de lezer", definition: "lecteur d'un journal ou d'un site", type: "" },
  { terme: "de kijkcijfers", definition: "audience d'un programme, parts d'écoute", type: "" },
  { terme: "de presentator", definition: "présentateur d'une émission", type: "" },
  { terme: "de primetime", definition: "heure de grande écoute, prime time", type: "" },
  { terme: "de reclame", definition: "publicité", type: "" },
  { terme: "de roddelpers", definition: "presse people (litt. presse à ragots)", type: "" },
  { terme: "het sociale netwerk", definition: "réseau social", type: "" },
  { terme: "het platform", definition: "plateforme en ligne", type: "" },
  { terme: "de applicatie", definition: "application mobile", type: "" },
  { terme: "het profiel", definition: "profil d'un compte en ligne", type: "" },
  { terme: "het account", definition: "compte utilisateur en ligne", type: "" },
  { terme: "de gebruiker", definition: "utilisateur d'un service numérique", type: "" },
  { terme: "het wachtwoord", definition: "mot de passe", type: "" },
  { terme: "de post", definition: "publication sur un réseau social", type: "" },
  { terme: "het delen", definition: "partage d'un contenu en ligne", type: "" },
  { terme: "de like", definition: "mention j'aime sous une publication", type: "" },
  { terme: "de reactie", definition: "commentaire sous une publication", type: "" },
  { terme: "de volger", definition: "abonné à un compte, follower", type: "" },
  { terme: "de influencer", definition: "influenceur sur les réseaux sociaux", type: "" },
  { terme: "de contentmaker", definition: "créateur de contenu en ligne", type: "" },
  { terme: "het privébericht", definition: "message privé", type: "" },
  { terme: "de hyperlink", definition: "lien vers une page web", type: "" },
  { terme: "het scherm", definition: "écran d'un appareil", type: "" },
  { terme: "de smartphone", definition: "téléphone portable intelligent", type: "" },
  { terme: "de melding", definition: "notification poussée par une application", type: "" },
  { terme: "het algoritme", definition: "algorithme qui filtre ce que l'on voit en ligne", type: "" },
  { terme: "de desinformatie", definition: "désinformation", type: "" },
  { terme: "het nepnieuws", definition: "fausses informations, fake news", type: "" },
  { terme: "het gerucht", definition: "rumeur", type: "" },
  { terme: "de factcheck", definition: "vérification des faits", type: "" },
  { terme: "de censuur", definition: "censure", type: "" },
  { terme: "de persvrijheid", definition: "liberté de la presse", type: "" },
  { terme: "de privacy", definition: "protection de la vie privée en ligne", type: "" },
  { terme: "het online pesten", definition: "cyberharcèlement", type: "" },
  { terme: "het haatzaaien", definition: "discours de haine en ligne", type: "" },
  { terme: "het abonnement", definition: "abonnement à un journal ou un service numérique", type: "" },
  { terme: "de podcast", definition: "émission audio à écouter à la demande", type: "" },
  { terme: "de ondertiteling", definition: "sous-titres d'une vidéo", type: "" },
  { terme: "de schermafbeelding", definition: "capture d'écran", type: "" },
  { terme: "de zoekmachine", definition: "moteur de recherche", type: "" },
  { terme: "de trend", definition: "tendance du moment sur les réseaux", type: "" },
  { terme: "de controverse", definition: "polémique, débat vif", type: "" },
  { terme: "de nieuwsbrief", definition: "lettre d'information envoyée par e-mail", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "publiceren", definition: "publier un contenu", type: "" },
  { terme: "delen", definition: "partager un contenu en ligne", type: "" },
  { terme: "volgen", definition: "suivre un compte sur un réseau social", type: "" },
  { terme: "ontvolgen", definition: "se désabonner d'un compte", type: "" },
  { terme: "reageren", definition: "commenter une publication", type: "" },
  { terme: "uploaden", definition: "mettre un fichier en ligne", type: "" },
  { terme: "downloaden", definition: "télécharger un fichier", type: "" },
  { terme: "kijken naar", definition: "regarder une émission ; ne veut pas dire inspecter au sens judiciaire", type: "" },
  { terme: "nieuws brengen", definition: "rapporter une information dans les médias", type: "" },
  { terme: "ontkennen", definition: "démentir une information", type: "" },
  { terme: "rapporteren", definition: "signaler un contenu abusif à la plateforme", type: "" },
  { terme: "blokkeren", definition: "bloquer un compte ou un contact", type: "" },
  { terme: "opnemen", definition: "enregistrer un son ou une vidéo ; pas graver", type: "" },
  { terme: "verwijderen", definition: "supprimer un contenu en ligne", type: "" },
  { terme: "viraal gaan", definition: "devenir viral, se propager très vite en ligne", type: "" },
  // —— 20 expressions ——
  { terme: "veel stof doen opwaaien", definition: "faire beaucoup parler de soi (litt. soulever beaucoup de poussière)", type: "expression" },
  { terme: "in de mode zijn", definition: "être très à la mode", type: "expression" },
  { terme: "de hele stad praat ervan", definition: "être sur toutes les lèvres (litt. toute la ville en parle)", type: "expression" },
  { terme: "sprookjes vertellen", definition: "raconter des histoires invraisemblables (litt. raconter des contes de fées)", type: "expression" },
  { terme: "de spijker op de kop slaan", definition: "mettre le doigt sur l'essentiel (litt. frapper le clou sur la tête)", type: "expression" },
  { terme: "zien is geloven", definition: "il faut le voir pour le croire", type: "expression" },
  { terme: "een beeld zegt meer dan duizend woorden", definition: "une image en dit plus qu'un long discours", type: "expression" },
  { terme: "zijn neus in andermans zaken steken", definition: "mettre son grain de sel sans y être invité", type: "expression" },
  { terme: "in de maling nemen", definition: "se moquer de quelqu'un, le berner", type: "expression" },
  { terme: "uit de school klappen", definition: "vendre la mèche, révéler un secret", type: "expression" },
  { terme: "met open mond staan", definition: "rester bouche bée", type: "expression" },
  { terme: "in alle windstreken", definition: "partout, dans tous les coins (litt. dans tous les vents)", type: "expression" },
  { terme: "erin trappen", definition: "tomber dans le panneau", type: "expression" },
  { terme: "gebakken lucht", definition: "paroles en l'air, promesses sans fond (litt. air cuit)", type: "expression" },
  { terme: "kletsen als een tierelier", definition: "bavarder sans arrêt (litt. papoter comme un merle)", type: "expression" },
  { terme: "vuile was buiten hangen", definition: "régler ses comptes en public (litt. étendre le linge sale dehors)", type: "expression" },
  { terme: "van mond tot mond", definition: "de bouche à oreille", type: "expression" },
  { terme: "als een lopend vuurtje verspreiden", definition: "se répandre comme une traînée de poudre", type: "expression" },
  { terme: "zijn mond houden", definition: "garder le silence, ne pas révéler d'information", type: "expression" },
  { terme: "zwart maken", definition: "dénigrer quelqu'un dans les médias (litt. noircir)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-04-medias-reseaux.xlsx"));