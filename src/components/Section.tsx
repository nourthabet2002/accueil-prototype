import type { ReactNode } from "react";

type Props = {
  id: string; // cible des liens « #id »
  titre: string;
  fond?: string; // classe Tailwind de couleur de fond
  children: ReactNode;
};

// Cadre commun aux sections : fond, marges, largeur maximale et titre.
export function Section({ id, titre, fond = "bg-white", children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={fond}>
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <h2
          id={`${id}-titre`}
          className="text-3xl font-bold text-balance text-marine sm:text-4xl"
        >
          {titre}
        </h2>
        {children}
      </div>
    </section>
  );
}
