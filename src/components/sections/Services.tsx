import { Glasses, Sun, Eye, Brain } from "lucide-react"
import Image from "next/image"
import lentes from "@/assets/lentes.jpeg"
import contacto from "@/assets/contact.jpeg"
import gafas from "@/assets/gafas.jpeg"
import terapia from "@/assets/terapiavisual.jpeg"

const services = [
  {
    icon: Glasses,
    title: "Anteojos Recetados",
    description: "Amplia variedad de monturas y cristales de las mejores marcas para tu graduacion.",
    photo: lentes,
    photoAlt: "Anteojos recetados en Optica Morea",
  },
  {
    icon: Sun,
    title: "Anteojos de Sol",
    description: "Protege tus ojos con estilo. Modelos exclusivos con proteccion UV certificada.",
    photo: gafas,
    photoAlt: "Anteojos de sol en Optica Morea",
  },
  {
    icon: Eye,
    title: "Lentes de Contacto",
    description: "Lentes blandas y rigidas adaptadas a tus necesidades visuales.",
    photo: contacto,
    photoAlt: "Lentes de contacto en Optica Morea",
  },
  {
    icon: Brain,
    title: "Terapia Visual",
    description: "Tratamientos especializados para mejorar la funcion visual y el rendimiento.",
    photo: terapia,
    photoAlt: "Terapia visual en Optica Morea",
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <span className="inline-block bg-[#FFD600] text-[#111827] text-sm font-black uppercase tracking-widest px-5 py-2 rounded-full mb-4">
            Nuestros Servicios
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-default"
            >
              {/* Background photo */}
              <Image
                src={service.photo}
                alt={service.photoAlt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-[#111827]/90 via-[#111827]/40 to-transparent group-hover:from-[#111827]/95 transition-all duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="mb-3 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FFD600] text-[#111827] group-hover:scale-110 transition-transform duration-200 self-start">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black text-white mb-1">
                  {service.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
