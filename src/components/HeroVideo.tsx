"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { hero } from "@/data/accueil";

// La vidéo est réservée aux écrans larges, sans « réduire les animations ».
const CONDITION_VIDEO =
  "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

// Prévient React quand la condition change (fenêtre redimensionnée, réglage modifié).
function surveiller(prevenir: () => void) {
  const requete = window.matchMedia(CONDITION_VIDEO);
  requete.addEventListener("change", prevenir);
  return () => requete.removeEventListener("change", prevenir);
}

export function HeroVideo() {
  const afficherVideo = useSyncExternalStore(
    surveiller,
    () => window.matchMedia(CONDITION_VIDEO).matches,
    () => false, // côté serveur, l'écran est inconnu : on part de l'image seule
  );

  const video = useRef<HTMLVideoElement>(null);
  const [enLecture, setEnLecture] = useState(false);

  function basculerLecture() {
    if (!video.current) return;
    if (video.current.paused) {
      // Le navigateur peut refuser la lecture : le bouton reste alors sur « Lire ».
      video.current.play().catch(() => {});
    } else {
      video.current.pause();
    }
  }

  return (
    <>
      {/* Fond décoratif : image, vidéo éventuelle, puis voile bleu foncé à 55 %. */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/hero/hero.jpg"
          alt=""
          fill
          preload
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
        {afficherVideo && (
          <video
            ref={video}
            src="/hero/hero.mp4"
            poster="/hero/hero.jpg"
            autoPlay
            muted
            loop
            playsInline
            tabIndex={-1}
            onPlay={() => setEnLecture(true)}
            onPause={() => setEnLecture(false)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-marine/55" />
      </div>

      {/* En bas à droite : bouton pause et mention IA. */}
      <div className="absolute right-4 bottom-4 z-20 flex items-center gap-3">
        {afficherVideo && (
          <button
            type="button"
            onClick={basculerLecture}
            aria-label={
              enLecture ? "Mettre la vidéo en pause" : "Lire la vidéo"
            }
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-marine/80 text-white hover:bg-marine focus-visible:outline-white"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              {enLecture ? (
                <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
              ) : (
                <path d="M8 5v14l11-7z" />
              )}
            </svg>
          </button>
        )}
        <p className="rounded bg-marine/80 px-2 py-1 text-xs text-white">
          {afficherVideo ? hero.mentionVideo : hero.mentionImage}
        </p>
      </div>
    </>
  );
}
