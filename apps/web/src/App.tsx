import { BotaoWhatsAppFlutuante } from "@/components/BotaoWhatsAppFlutuante";
import { ProvedorConstrucao } from "@/construcao";
import { SimuladorProvider } from "@/contexts/SimuladorContext";
import { Depoimentos } from "@/sections/depoimentos/Depoimentos";
import { Footer } from "@/sections/footer/Footer";
import { Header } from "@/sections/header/Header";
import { Hero } from "@/sections/hero/Hero";
import { Materiais } from "@/sections/materiais/Materiais";
import { Oficio } from "@/sections/oficio/Oficio";
import { Projetos } from "@/sections/projetos/Projetos";
import { Simulador } from "@/sections/simulador/Simulador";

/** Página única do ateliê: só compõe as seções; cada uma cuida do próprio estado */
export default function App() {
  return (
    <ProvedorConstrucao>
      <SimuladorProvider>
        {/* overflow-x-clip: cursores da construção nascem fora da tela sem alargar a página (e sem quebrar o sticky) */}
        <div className="min-h-dvh overflow-x-clip bg-[#0d0c0a] text-[#f5f1eb] font-sans antialiased selection:bg-amber-600/30 selection:text-amber-200">
          <Header />
          <Hero />
          <Projetos />
          <Oficio />
          <Materiais />
          <Simulador />
          <Depoimentos />
          <BotaoWhatsAppFlutuante />
          <Footer />
        </div>
      </SimuladorProvider>
    </ProvedorConstrucao>
  );
}
