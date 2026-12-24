import { Section } from "@/components/Section";
import { actualites } from "@/data/accueil";

// Transforme « 2026-11-16 » en « 16 novembre 2026 ».
const formatDate = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function Actualites() {
  return (
    <Section id="actualites" titre={actualites.titre} fond="bg-bleu-clair">
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {actualites.articles.map((article) => (
          <li key={article.titre} className="rounded-lg bg-white p-6">
            <p className="text-sm">
              <span className="font-semibold text-vert">
                {article.categorie}
              </span>
              {", "}
              <time dateTime={article.date}>
                {formatDate.format(new Date(article.date))}
              </time>
            </p>
            <h3 className="mt-3 text-xl font-semibold text-marine">
              {article.titre}
            </h3>
            <p className="mt-2 leading-relaxed">{article.texte}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
