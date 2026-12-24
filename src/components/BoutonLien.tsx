import type { Lien } from "@/data/accueil";

// Lien présenté comme un bouton bleu.
export function BoutonLien({ lien }: { lien: Lien }) {
  return (
    <a
      href={lien.href}
      className="mt-8 inline-block rounded-md bg-bleu px-6 py-3 font-semibold text-white transition-colors hover:bg-marine"
    >
      {lien.texte}
    </a>
  );
}
