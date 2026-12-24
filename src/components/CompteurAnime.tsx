"use client";

import { useEffect, useRef, useState } from "react";

const DUREE = 1500; // en millisecondes

type Props = { valeur: number; suffixe: string };

export function CompteurAnime({ valeur, suffixe }: Props) {
  const element = useRef<HTMLSpanElement>(null);
  // On part de la valeur finale : elle reste lisible même sans animation.
  const [affiche, setAffiche] = useState(valeur);

  useEffect(() => {
    if (!element.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let image = 0;

    function animer() {
      const debut = performance.now();
      function etape(maintenant: number) {
        const avancement = Math.min(
          Math.max((maintenant - debut) / DUREE, 0),
          1,
        );
        const ralenti = 1 - (1 - avancement) ** 3; // rapide, puis plus lent
        setAffiche(Math.round(valeur * ralenti));
        if (avancement < 1) image = requestAnimationFrame(etape);
      }
      image = requestAnimationFrame(etape);
    }

    // Prévient quand le compteur entre dans l'écran.
    const observateur = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting) {
        observateur.disconnect(); // l'animation ne se joue qu'une fois
        animer();
      } else {
        setAffiche(0);
      }
    });
    observateur.observe(element.current);

    return () => {
      observateur.disconnect();
      cancelAnimationFrame(image);
    };
  }, [valeur]);

  return (
    <span ref={element}>
      {/* Les lecteurs d'écran lisent directement la valeur finale. */}
      <span className="sr-only">
        {valeur}
        {suffixe}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        {affiche}
        {suffixe}
      </span>
    </span>
  );
}
