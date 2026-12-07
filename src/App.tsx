import { Dither } from "@/components/magicui/dither"
import { Footer } from "@/components/sections/footer"
import { Header } from "@/components/sections/header"
import { TabSection } from "@/components/sections/tab-section"

/** Entardecer: parte do preto do projeto (zinc-950), passa por brasa e laranja até o dourado das cristas. */
/** Amanhecer (tema claro): branco, amarelo-manteiga, âmbar e um laranja leve nas cristas. */
const DAWN = ["#ffffff", "#fffbea", "#fff0b3", "#fcd980", "#fbaa2c", "#f58a0b"]
const SUNSET = ["#09090b", "#26130d", "#5c2110", "#b8400f", "#f08a24", "#ffd27a"]

export default function App() {
  return (
    <>
      {/* Fundo fixo: a página rola por cima. Entardecer no escuro (rampa completa) e amanhecer no claro (tons bem leves). */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <Dither pattern="dunes" colors={SUNSET} className="hidden opacity-50 dark:block" />
        <Dither pattern="dunes" colors={DAWN} className="opacity-70 dark:hidden" />
      </div>
      <div className="mx-auto flex min-h-svh max-w-2xl flex-col gap-8 px-5 py-10 sm:py-12">
        <Header />
        <main className="flex-1">
          <TabSection />
        </main>
        <Footer />
      </div>
    </>
  )
}
