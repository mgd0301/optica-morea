import { ShieldCheck } from "lucide-react"

const obrasSociales = [
  "Apross",
  "Pami",
  "Sancor",
  "Jerarquicos Salud",
  "Dasuten",
  "Swiss Medical",
  "Poder Judicial Nacion",
  "Caja Notarial",
  "Federada Salud",
  "Grupo Famm",
  "Suoem",
  "Ospil",
  "Avalian",
  "Prevencion Salud",
  "SOS",
  "Osdop Sadop",
  "Sume Salud",
  "Union Personal",
  "Paviotti",
]

export function ObrasSociales() {
  return (
    <section id="obras-sociales" className="py-24 bg-[#111827]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <span className="inline-block bg-[#FFD600] text-[#111827] text-sm font-black uppercase tracking-widest px-5 py-2 rounded-full mb-4">
            Cobertura
          </span>
          <h2 className="italic text-4xl font-black text-white sm:text-5xl text-balance">
            Trabajamos con todas las obras sociales
          </h2>
          <p className="mt-4 text-white/60 max-w-2xl mx-auto text-lg">
            Aceptamos la mayoria de las obras sociales y prepagas. Si no encontras la tuya, consultanos directamente.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {obrasSociales.map((os, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-white/6 rounded-2xl px-5 py-4 border border-white/10 hover:border-[#FFD600] hover:bg-white/10 hover:scale-105 transition-all duration-200"
            >
              <ShieldCheck className="h-5 w-5 text-[#FFD600] shrink-0" />
              <span className="text-sm font-semibold text-white/85">{os}</span>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-white/40 text-sm">
          ¿No encontras tu obra social?{" "}
          <a href="#contacto" className="text-[#FFD600] font-bold hover:underline">
            Consultanos
          </a>
        </p>
      </div>
    </section>
  )
}
