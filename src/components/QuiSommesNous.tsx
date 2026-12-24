import { Section } from "@/components/Section";
import { quiSommesNous } from "@/data/accueil";

export function QuiSommesNous() {
  return (
    <Section id="entreprise" titre={quiSommesNous.titre}>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed">
        {quiSommesNous.texte}
      </p>
      <a
        href={quiSommesNous.lien.href}
        className="mt-6 inline-block py-1 font-semibold text-bleu underline underline-offset-4 hover:text-marine"
      >
        {quiSommesNous.lien.texte}
      </a>
    </Section>
  );
}
