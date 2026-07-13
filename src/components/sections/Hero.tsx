import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles } from "lucide-react"
import heroPhoto from "@/assets/IMG_9902.jpeg"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <div className="absolute inset-0">
        <Image
          src={heroPhoto}
          alt="Interior de Optica Morea"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#111827]/85 via-[#111827]/50 to-[#111827]/30" />
      </div>

      {/* Floating decorative dots */}
      {/* <div className="absolute top-24 right-16 w-20 h-20 rounded-full bg-[#FFD600]/30 blur-xl animate-float" />
      <div className="absolute bottom-32 left-12 w-32 h-32 rounded-full bg-[#FFD600]/20 blur-2xl animate-float-slow" />
      <div className="absolute top-1/3 left-10 w-4 h-4 rounded-full bg-[#FFD600] animate-float opacity-80" />
      <div className="absolute top-1/4 right-1/4 w-3 h-3 rounded-full bg-[#FFD600] animate-float-slow opacity-60" />
      <div className="absolute bottom-1/3 right-10 w-5 h-5 rounded-full bg-[#FFD600] animate-float opacity-50" /> */}

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center lg:px-8">
        {/* <div className="mb-8 flex justify-center animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD600] px-5 py-2 text-sm font-bold text-[#111827] shadow-lg animate-pulse-yellow">
            <Sparkles className="h-4 w-4" />
            Trabajamos con todas las obras sociales
          </span>
        </div> */}

        <h1 className="animate-fade-up-delay text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl text-balance drop-shadow-lg uppercase" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
          Optica <span className="text-[#FFD600]">Morea</span>
        </h1>

        <p className="animate-fade-up-delay2 mt-6 text-xl leading-relaxed text-white/85 max-w-2xl mx-auto text-pretty font-medium">
          Anteojos recetados, de sol, lentes de contacto, accesorios y terapia visual.
          Aceptamos todos los medios de pago.
        </p>

        <div className="animate-fade-up-delay2 mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/catalogo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#FFD600] hover:bg-[#E6C200] text-[#111827] text-base font-black shadow-xl hover:scale-105 transition-all duration-200"
          >
            Ver Catalogo
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="#contacto"
            className="inline-flex items-center justify-center px-8 py-4 rounded-2xl border-2 border-white text-white text-base font-bold hover:bg-white hover:text-[#111827] hover:scale-105 transition-all duration-200"
          >
            Contactanos
          </Link>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-white/50">
            <span className="text-xs uppercase tracking-widest">Descubre mas</span>
            <div className="w-px h-12 bg-linear-to-b from-white/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
