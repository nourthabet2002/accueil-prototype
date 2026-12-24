import { entreprise, piedDePage } from "@/data/accueil";

export function PiedDePage() {
  return (
    <footer id="contact" className="bg-marine text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <h2 className="text-lg font-semibold">Contact</h2>
          {/* Coordonnées fictives : simple texte, sans lien d'appel ni d'e-mail. */}
          <address className="mt-4 space-y-2 not-italic">
            <p>{entreprise.nom}</p>
            <p>{entreprise.adresse}</p>
            <p>{entreprise.telephone}</p>
            <p>{entreprise.email}</p>
          </address>
        </div>

        <nav aria-labelledby="liens-titre">
          <h2 id="liens-titre" className="text-lg font-semibold">
            Liens
          </h2>
          <ul className="mt-3">
            {piedDePage.liens.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="inline-block py-1 underline-offset-4 hover:underline focus-visible:outline-white"
                >
                  {lien.texte}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-semibold">Mentions légales</h2>
          <p className="mt-4 leading-relaxed">{piedDePage.mentionsLegales}</p>
        </div>
      </div>

      <p className="border-t border-white/20 px-6 py-6 text-center text-sm">
        {piedDePage.mentionPrototype}
      </p>
    </footer>
  );
}
