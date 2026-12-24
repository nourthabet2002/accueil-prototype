# Page d'accueil : prototype

Prototype de page d'accueil pour un fabricant marocain de dispositifs médicaux à usage unique.

**Toutes les données sont fictives** (textes, chiffres, contacts, actualités). La vidéo et l'image du hero sont générées par IA. Le site demande aux moteurs de recherche de ne pas le référencer.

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
