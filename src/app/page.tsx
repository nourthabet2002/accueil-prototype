import { Actualites } from "@/components/Actualites";
import { AppelFinal } from "@/components/AppelFinal";
import { Carrieres } from "@/components/Carrieres";
import { ChiffresCles } from "@/components/ChiffresCles";
import { Expertise } from "@/components/Expertise";
import { Hero } from "@/components/Hero";
import { International } from "@/components/International";
import { PiedDePage } from "@/components/PiedDePage";
import { Qualite } from "@/components/Qualite";
import { QuiSommesNous } from "@/components/QuiSommesNous";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <QuiSommesNous />
        <ChiffresCles />
        <Expertise />
        <Qualite />
        <International />
        <Actualites />
        <Carrieres />
        <AppelFinal />
      </main>
      <PiedDePage />
    </>
  );
}
