import type { ReactNode } from "react";
import type { NomIcone } from "@/data/accueil";

// Record<NomIcone, …> oblige à fournir un dessin pour chaque nom d'icône.
const dessins: Record<NomIcone, ReactNode> = {
  // Pansement
  plaies: (
    <g transform="rotate(-45 12 12)">
      <rect x="2" y="7.5" width="20" height="9" rx="4.5" />
      <path d="M8 7.5v9M16 7.5v9M11 10.8h.01M13 13.2h.01M13 10.8h.01M11 13.2h.01" />
    </g>
  ),
  // Bouclier
  protection: (
    <path d="M12 3l7.5 3v5.5c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5V6zM12 8.5v6M9 11.5h6" />
  ),
  // Poche de perfusion
  perfusion: (
    <path d="M10 2.5h4M12 2.5V5M8 5h8a1 1 0 0 1 1 1v7a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3V6a1 1 0 0 1 1-1zM7 10h10M12 16v5.5" />
  ),
  // Œil
  ophtalmologie: (
    <>
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

export function Icone({ nom }: { nom: NomIcone }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10"
    >
      {dessins[nom]}
    </svg>
  );
}
