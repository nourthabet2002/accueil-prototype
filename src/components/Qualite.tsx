import { Section } from "@/components/Section";
import { qualite } from "@/data/accueil";

export function Qualite() {
  return (
    <Section id="qualite" titre={qualite.titre} fond="bg-bleu-clair">
      <p className="mt-6 max-w-3xl text-lg leading-relaxed">{qualite.texte}</p>
    </Section>
  );
}
