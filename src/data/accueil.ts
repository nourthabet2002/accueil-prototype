// Tous les textes de la page d'accueil.
// DONNÉES FICTIVES : à remplacer et à faire valider avant toute mise en ligne.

// Un lien commençant par « # » mène à la section de la page qui porte cet id.
export type Lien = { texte: string; href: string };

export type NomIcone = "plaies" | "protection" | "perfusion" | "ophtalmologie";

export type Chiffre = { valeur: number; suffixe: string; libelle: string };
export type Domaine = { icone: NomIcone; titre: string; texte: string };
export type Actualite = {
  date: string; // format AAAA-MM-JJ
  categorie: string;
  titre: string;
  texte: string;
};

export const entreprise = {
  nom: "[Nom de l'entreprise]",
  adresse: "[Adresse à compléter], Maroc",
  telephone: "+212 5 00 00 00 00",
  email: "contact@example.com",
};

export const hero = {
  titre: "Fabricant marocain de dispositifs médicaux à usage unique",
  phrase:
    "Conception et fabrication au Maroc, pour le marché national et l'export",
  boutonPrincipal: { texte: "Découvrir l'entreprise", href: "#entreprise" } as Lien,
  boutonSecondaire: { texte: "Nous contacter", href: "#contact" } as Lien,
  mentionVideo: "Vidéo générée par IA",
  mentionImage: "Image générée par IA",
};

export const quiSommesNous = {
  titre: "Qui sommes-nous",
  texte:
    "Nous concevons et fabriquons au Maroc des dispositifs médicaux à usage unique. Nos équipes suivent chaque produit, de la conception au conditionnement. Nous travaillons avec des établissements de santé et des distributeurs, au Maroc et à l'étranger.",
  lien: { texte: "En savoir plus", href: "#expertise" } as Lien,
};

export const chiffresCles = {
  titre: "Chiffres clés",
  mention: "[à confirmer]",
  chiffres: [
    { valeur: 120, suffixe: "", libelle: "collaborateurs" },
    { valeur: 45, suffixe: "", libelle: "références de produits" },
    { valeur: 8, suffixe: "", libelle: "pays d'export" },
  ] as Chiffre[],
};

export const expertise = {
  titre: "Nos domaines d'expertise",
  domaines: [
    {
      icone: "plaies",
      titre: "Soin des plaies",
      texte: "Compresses, pansements et bandes pour les soins courants.",
    },
    {
      icone: "protection",
      titre: "Protection",
      texte: "Masques, blouses et champs pour les soignants et les patients.",
    },
    {
      icone: "perfusion",
      titre: "Perfusion",
      texte: "Tubulures et accessoires à usage unique pour la perfusion.",
    },
    {
      icone: "ophtalmologie",
      titre: "Ophtalmologie",
      texte: "Compresses oculaires et consommables pour les soins des yeux.",
    },
  ] as Domaine[],
};

export const qualite = {
  titre: "Qualité",
  texte:
    "Notre système qualité couvre l'ensemble de l'activité : choix des matières, contrôles en cours de fabrication, traçabilité des lots et traitement des réclamations. Les procédures sont documentées et revues régulièrement.",
};

export const international = {
  titre: "International",
  texte:
    "Nous recherchons des partenaires pour distribuer nos produits hors du Maroc. Présentez-nous votre activité et les marchés que vous couvrez.",
  bouton: { texte: "Devenir distributeur", href: "#contact" } as Lien,
};

export const actualites = {
  titre: "Actualités",
  articles: [
    {
      date: "2026-11-16",
      categorie: "Production",
      titre: "Une nouvelle ligne de conditionnement",
      texte: "Exemple d'article : une ligne supplémentaire entre en service dans l'atelier.",
    },
    {
      date: "2026-10-05",
      categorie: "Salon",
      titre: "Rencontrons-nous sur un salon professionnel",
      texte: "Exemple d'article : l'équipe commerciale présente ses gammes aux visiteurs.",
    },
    {
      date: "2026-09-14",
      categorie: "Équipe",
      titre: "Une journée de formation aux bonnes pratiques",
      texte: "Exemple d'article : les équipes de production révisent les règles d'hygiène.",
    },
  ] as Actualite[],
};

export const carrieres = {
  titre: "Rejoignez nos équipes",
  texte:
    "Production, qualité, logistique ou fonctions support : envoyez-nous votre candidature.",
  bouton: { texte: "Envoyer une candidature", href: "#contact" } as Lien,
};

export const appelFinal = {
  titre: "Un projet ? Une demande de devis ?",
  bouton: { texte: "Nous contacter", href: "#contact" } as Lien,
};

export const piedDePage = {
  liens: [
    { texte: "Qui sommes-nous", href: "#entreprise" },
    { texte: "Domaines d'expertise", href: "#expertise" },
    { texte: "Qualité", href: "#qualite" },
    { texte: "International", href: "#international" },
    { texte: "Actualités", href: "#actualites" },
    { texte: "Carrières", href: "#carrieres" },
  ] as Lien[],
  mentionsLegales:
    "Éditeur, directeur de la publication et hébergeur : [à compléter].",
  mentionPrototype: "Prototype — données fictives",
};
