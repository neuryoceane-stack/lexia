/**
 * Pack 10 — Culture & arts (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a cultura", definition: "culture, ensemble des arts et des savoirs d'une société", type: "" },
  { terme: "a arte", definition: "art", type: "" },
  { terme: "o artista", definition: "artiste", type: "" },
  { terme: "a obra de arte", definition: "œuvre d'art", type: "" },
  { terme: "o museu", definition: "musée", type: "" },
  { terme: "a exposição", definition: "exposition d'œuvres", type: "" },
  { terme: "a galeria", definition: "galerie d'art", type: "" },
  { terme: "a pintura", definition: "peinture, l'art ou le tableau", type: "" },
  { terme: "o pintor", definition: "peintre", type: "" },
  { terme: "a tela", definition: "toile sur laquelle peint l'artiste", type: "" },
  { terme: "o pincel", definition: "pinceau", type: "" },
  { terme: "a escultura", definition: "sculpture", type: "" },
  { terme: "a estátua", definition: "statue", type: "" },
  { terme: "o retrato", definition: "portrait", type: "" },
  { terme: "a paisagem", definition: "paysage, en peinture comme dans la nature", type: "" },
  { terme: "o desenho", definition: "dessin", type: "" },
  { terme: "a fotografia", definition: "photographie, l'art ou la photo", type: "" },
  { terme: "o azulejo", definition: "carreau de faïence peint, typique du Portugal", type: "" },
  { terme: "o património", definition: "patrimoine culturel ou historique", type: "" },
  { terme: "o monumento", definition: "monument", type: "" },
  { terme: "a arquitetura", definition: "architecture", type: "" },
  { terme: "o cinema", definition: "cinéma, l'art ou la salle", type: "" },
  { terme: "o filme", definition: "film", type: "" },
  { terme: "o realizador", definition: "réalisateur de cinéma (terme du Portugal)", type: "" },
  { terme: "o ator", definition: "acteur", type: "" },
  { terme: "a atriz", definition: "actrice", type: "" },
  { terme: "o guião", definition: "scénario d'un film (terme du Portugal)", type: "" },
  { terme: "a estreia", definition: "première d'un film ou d'un spectacle", type: "" },
  { terme: "a sessão", definition: "séance de cinéma", type: "" },
  { terme: "a longa-metragem", definition: "long métrage", type: "" },
  { terme: "a curta-metragem", definition: "court métrage", type: "" },
  { terme: "o teatro", definition: "théâtre", type: "" },
  { terme: "a peça de teatro", definition: "pièce de théâtre", type: "" },
  { terme: "o palco", definition: "scène, plateau où jouent les artistes", type: "" },
  { terme: "o espetáculo", definition: "spectacle", type: "" },
  { terme: "o público", definition: "public, spectateurs", type: "" },
  { terme: "os aplausos", definition: "applaudissements", type: "" },
  { terme: "a personagem", definition: "personnage d'une œuvre (féminin au Portugal)", type: "" },
  { terme: "o ensaio", definition: "répétition d'un spectacle ; aussi un essai écrit", type: "" },
  { terme: "a música", definition: "musique ; aussi un morceau, une chanson", type: "" },
  { terme: "o músico", definition: "musicien", type: "" },
  { terme: "o cantor", definition: "chanteur", type: "" },
  { terme: "a canção", definition: "chanson", type: "" },
  { terme: "a letra", definition: "paroles d'une chanson ; aussi une lettre de l'alphabet", type: "" },
  { terme: "o concerto", definition: "concert", type: "" },
  { terme: "a banda", definition: "groupe de musique", type: "" },
  { terme: "a orquestra", definition: "orchestre", type: "" },
  { terme: "o instrumento", definition: "instrument de musique", type: "" },
  { terme: "a guitarra portuguesa", definition: "guitare à douze cordes qui accompagne le fado", type: "" },
  { terme: "o fado", definition: "chant populaire portugais, mélancolique", type: "" },
  { terme: "o fadista", definition: "chanteur de fado", type: "" },
  { terme: "o festival", definition: "festival", type: "" },
  { terme: "a literatura", definition: "littérature", type: "" },
  { terme: "o escritor", definition: "écrivain", type: "" },
  { terme: "o romance", definition: "roman ; faux ami : une romance amoureuse se dit namoro", type: "" },
  { terme: "o conto", definition: "conte ou nouvelle", type: "" },
  { terme: "o poema", definition: "poème", type: "" },
  { terme: "o poeta", definition: "poète", type: "" },
  { terme: "a obra-prima", definition: "chef-d'œuvre", type: "" },
  { terme: "a dança", definition: "danse", type: "" },
  { terme: "o bailado", definition: "ballet (terme du Portugal)", type: "" },
  { terme: "o estilo", definition: "style", type: "" },
  { terme: "a inspiração", definition: "inspiration", type: "" },
  { terme: "o crítico", definition: "critique, personne qui juge les œuvres", type: "" },
  { terme: "a banda desenhada", definition: "bande dessinée (terme du Portugal)", type: "" },

  // —— 15 verbes ——
  { terme: "pintar", definition: "peindre", type: "" },
  { terme: "desenhar", definition: "dessiner", type: "" },
  { terme: "esculpir", definition: "sculpter", type: "" },
  { terme: "fotografar", definition: "photographier", type: "" },
  { terme: "representar", definition: "jouer un rôle sur scène ; aussi représenter", type: "" },
  { terme: "ensaiar", definition: "répéter un spectacle", type: "" },
  { terme: "cantar", definition: "chanter", type: "" },
  { terme: "tocar", definition: "jouer d'un instrument ; aussi toucher", type: "" },
  { terme: "dançar", definition: "danser", type: "" },
  { terme: "aplaudir", definition: "applaudir", type: "" },
  { terme: "compor", definition: "composer une œuvre musicale", type: "" },
  { terme: "realizar", definition: "réaliser un film ; aussi accomplir", type: "" },
  { terme: "estrear", definition: "présenter pour la première fois au public", type: "" },
  { terme: "exibir", definition: "projeter un film ou exposer une œuvre", type: "" },
  { terme: "inspirar-se", definition: "s'inspirer", type: "" },

  // —— 20 expressions ——
  { terme: "fazer uma cena", definition: "faire une scène, se donner en spectacle", type: "expression" },
  { terme: "entrar em cena", definition: "intervenir, faire son apparition (litt. entrer en scène)", type: "expression" },
  { terme: "sair de cena", definition: "se retirer, ne plus se montrer (litt. quitter la scène)", type: "expression" },
  { terme: "dançar conforme a música", definition: "s'adapter aux circonstances (litt. danser selon la musique)", type: "expression" },
  { terme: "ser música para os ouvidos", definition: "être très agréable à entendre (litt. être de la musique pour les oreilles)", type: "expression" },
  { terme: "tocar de ouvido", definition: "jouer d'oreille ; au figuré, improviser sans préparation", type: "expression" },
  { terme: "fazer um filme", definition: "en faire tout un drame, exagérer (litt. faire un film)", type: "expression" },
  { terme: "uma obra de Santa Engrácia", definition: "travail qui n'en finit jamais (litt. un chantier de Santa Engrácia, église de Lisbonne)", type: "expression" },
  { terme: "pintar a manta", definition: "faire des bêtises, s'amuser sans retenue", type: "expression" },
  { terme: "nem pintado", definition: "en aucun cas, même pas en peinture", type: "expression" },
  { terme: "ser cabeça de cartaz", definition: "être la vedette d'un événement (litt. être tête d'affiche)", type: "expression" },
  { terme: "ficar para a história", definition: "rester dans les mémoires, entrer dans l'histoire", type: "expression" },
  { terme: "cantar de galo", definition: "faire le fier, crier victoire (litt. chanter comme un coq)", type: "expression" },
  { terme: "quem canta seus males espanta", definition: "chanter chasse les soucis (litt. qui chante éloigne ses malheurs)", type: "expression" },
  { terme: "nos bastidores", definition: "en coulisses, en secret", type: "expression" },
  { terme: "ler nas entrelinhas", definition: "lire entre les lignes, comprendre le sous-entendu", type: "expression" },
  { terme: "virar a página", definition: "tourner la page, passer à autre chose", type: "expression" },
  { terme: "fazer figura de urso", definition: "se ridiculiser en public (litt. faire figure d'ours)", type: "expression" },
  { terme: "gostos não se discutem", definition: "des goûts et des couleurs, on ne discute pas", type: "expression" },
  { terme: "bater sempre na mesma tecla", definition: "revenir sans cesse sur le même sujet (litt. taper toujours sur la même touche)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-10-culture-arts.xlsx"));
