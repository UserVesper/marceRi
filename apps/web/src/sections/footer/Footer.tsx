import { LogoFerrerlim } from "@/components/LogoFerrerlim";
import { CONTATO_ATELIE } from "@/data/contato";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0a0908] py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3.5">
          <LogoFerrerlim className="w-9 h-9" />
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-stone-100">FERRERLIM</span>
            <p className="text-xs text-stone-400 mt-0.5">Móveis Planejados em MDF &bull; Madeira Maciça Certificada</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-stone-400">
          <span>{CONTATO_ATELIE.cidade}</span>
          <span>Telefone: {CONTATO_ATELIE.telefone}</span>
          <span>{CONTATO_ATELIE.email}</span>
        </div>

        <p className="text-[11px] font-mono text-stone-500">
          &copy; {new Date().getFullYear()} Ferrerlim. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
