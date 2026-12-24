import { CompteurAnime } from "@/components/CompteurAnime";
import { Section } from "@/components/Section";
import { chiffresCles } from "@/data/accueil";

export function ChiffresCles() {
  return (
    <Section id="chiffres" titre={chiffresCles.titre} fond="bg-bleu-clair">
      <ul className="mt-10 grid gap-10 sm:grid-cols-3">
        {chiffresCles.chiffres.map((chiffre) => (
          <li key={chiffre.libelle}>
            <p className="text-5xl font-bold text-bleu">
              <CompteurAnime valeur={chiffre.valeur} suffixe={chiffre.suffixe} />
            </p>
            <p className="mt-2 text-lg font-medium text-marine">
              {chiffre.libelle}
            </p>
            <p className="mt-1 text-sm">{chiffresCles.mention}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
