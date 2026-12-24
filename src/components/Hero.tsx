import { HeroVideo } from "@/components/HeroVideo";
import { hero } from "@/data/accueil";

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-marine">
      <HeroVideo />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 text-white">
        <div className="max-w-3xl [text-shadow:0_1px_10px_rgb(11_37_69/0.8)]">
          <h1 className="text-4xl leading-tight font-bold text-balance sm:text-5xl lg:text-6xl">
            {hero.titre}
          </h1>
          <p className="mt-6 text-xl font-medium text-balance sm:text-2xl">{hero.phrase}</p>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={hero.boutonPrincipal.href}
            className="rounded-md bg-bleu px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-marine focus-visible:outline-white"
          >
            {hero.boutonPrincipal.texte}
          </a>
          <a
            href={hero.boutonSecondaire.href}
            className="rounded-md bg-white px-6 py-3 text-center font-semibold text-marine transition-colors hover:bg-bleu-clair focus-visible:outline-white"
          >
            {hero.boutonSecondaire.texte}
          </a>
        </div>
      </div>
    </section>
  );
}
