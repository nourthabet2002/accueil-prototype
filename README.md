# Page d'accueil : prototype

Prototype de page d'accueil pour un fabricant marocain de dispositifs médicaux à usage unique.

**Toutes les données sont fictives** (textes, chiffres, contacts, actualités). La vidéo et l'image du hero sont générées par IA. Le site demande aux moteurs de recherche de ne pas le référencer.

## Captures d'écran

L'entreprise présentée est fictive et la vidéo du hero est générée par IA. Cliquer sur une image pour l'agrandir.

<table>
  <tr>
    <td colspan="2" align="center">
      <a href="captures/01-accueil.png"><img src="captures/01-accueil.png" alt="Haut de la page d'accueil : titre, deux boutons et vidéo d'un atelier de fabrication" width="100%"></a>
      <br>
      01. Hero avec vidéo générée par IA
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="captures/02-sections.png"><img src="captures/02-sections.png" alt="Sections « Qui sommes-nous » et « Chiffres clés »" width="100%"></a>
      <br>
      02. Présentation et chiffres clés (fictifs)
    </td>
    <td width="50%" align="center" valign="top">
      <a href="captures/03-expertise.png"><img src="captures/03-expertise.png" alt="Sections « Nos domaines d'expertise » et « Qualité »" width="100%"></a>
      <br>
      03. Les quatre domaines d'expertise et la qualité
    </td>
  </tr>
</table>

## Technologies

Next.js 16 (App Router), TypeScript et Tailwind CSS.

## Lancer le projet

Il faut Node.js 20.9 ou plus ; une version LTS récente est conseillée.

```bash
npm install
npm run dev
```

Ouvrir ensuite http://localhost:3000.

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lance le site en développement |
| `npm run lint` | Cherche les erreurs courantes dans le code |
| `npm run build` | Prépare la version de production |
| `npm start` | Lance la version de production, après `npm run build` |

## Où modifier quoi

| Élément | Fichier |
| --- | --- |
| Textes, chiffres et contacts | `src/data/accueil.ts` |
| Couleurs et police | `src/app/globals.css` |
| Titre de l'onglet et référencement | `src/app/layout.tsx` |
| Ordre des sections | `src/app/page.tsx` |
| Contenu visuel de chaque section | `src/components/` |
| Vidéo et image du hero | `public/hero/` |

## Vidéo du hero

La vidéo s'affiche à partir de 768 px de large. Sur un écran plus étroit, ou si « réduire les animations » est activé, seule l'image `hero.jpg` est affichée et la vidéo n'est pas téléchargée.

## Avant une vraie mise en ligne

- Remplacer les données fictives et faire valider les textes.
- Confirmer les chiffres marqués « [à confirmer] ».
- Compléter les mentions légales.
- Retirer `robots` dans `src/app/layout.tsx` pour autoriser le référencement.
