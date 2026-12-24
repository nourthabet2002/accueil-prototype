import { appelFinal } from "@/data/accueil";

export function AppelFinal() {
  return (
    <section className="bg-bleu">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold text-balance text-white sm:text-4xl">
          {appelFinal.titre}
        </h2>
        <a
          href={appelFinal.bouton.href}
          className="shrink-0 rounded-md bg-white px-6 py-3 font-semibold text-marine transition-colors hover:bg-bleu-clair focus-visible:outline-white"
        >
          {appelFinal.bouton.texte}
        </a>
      </div>
    </section>
  );
}
