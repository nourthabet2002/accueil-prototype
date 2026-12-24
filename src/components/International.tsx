import { BoutonLien } from "@/components/BoutonLien";
import { Section } from "@/components/Section";
import { international } from "@/data/accueil";

export function International() {
  return (
    <Section id="international" titre={international.titre}>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed">
        {international.texte}
      </p>
      <BoutonLien lien={international.bouton} />
    </Section>
  );
}
