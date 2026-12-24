import { Icone } from "@/components/Icone";
import { Section } from "@/components/Section";
import { expertise } from "@/data/accueil";

export function Expertise() {
  return (
    <Section id="expertise" titre={expertise.titre}>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {expertise.domaines.map((domaine) => (
          <li key={domaine.titre} className="rounded-lg bg-vert-clair p-6">
            <div className="text-vert">
              <Icone nom={domaine.icone} />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-marine">
              {domaine.titre}
            </h3>
            <p className="mt-2 leading-relaxed">{domaine.texte}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
