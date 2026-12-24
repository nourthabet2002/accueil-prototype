import { BoutonLien } from "@/components/BoutonLien";
import { Section } from "@/components/Section";
import { carrieres } from "@/data/accueil";

export function Carrieres() {
  return (
    <Section id="carrieres" titre={carrieres.titre} fond="bg-vert-clair">
      <p className="mt-6 max-w-3xl text-lg leading-relaxed">
        {carrieres.texte}
      </p>
      <BoutonLien lien={carrieres.bouton} />
    </Section>
  );
}
