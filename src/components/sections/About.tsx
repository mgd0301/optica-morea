import { Check, Award, Users, Clock } from "lucide-react"
import Image from "next/image"
import interiorPhoto from "@/assets/IMG_9901.jpeg"
import storefrontPhoto from "@/assets/EXTERIOR.webp"

const features = [
  "Trabajamos con todas las obras sociales",
  "Todos los medios de pago aceptados",
  "Atencion personalizada",
  "Profesionales capacitados",
]

const stats = [
  { icon: Award, value: "+15", label: "Anos de experiencia" },
  { icon: Users, value: "+5000", label: "Clientes satisfechos" },
  { icon: Clock, value: "2", label: "Sucursales" },
]

export function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#F9FAFB]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block bg-[#FFD600] text-[#111827] text-sm font-black uppercase tracking-widest px-5 py-2 rounded-full mb-4">
              Sobre Nosotros
            </span>
            <h2 className="italic text-4xl font-black text-[#111827] sm:text-5xl text-balance">
              Cuidamos tu vision con dedicacion y profesionalismo
            </h2>
            <p className="mt-6 text-[#374151]/80 leading-relaxed text-lg">
              En Optica Morea nos especializamos en brindar soluciones visuales de calidad.
              Contamos con un equipo de profesionales comprometidos con tu bienestar visual,
              ofreciendo productos de las mejores marcas y servicios personalizados.
            </p>
            <p className="mt-4 text-[#374151]/70 leading-relaxed">
              Nuestra mision es mejorar la calidad de vida de nuestros clientes a traves
              de una atencion excepcional y productos de primera calidad.
            </p>

            <ul className="mt-8 space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#FFD600] flex items-center justify-center">
                    <Check className="h-3.5 w-3.5 text-[#111827]" />
                  </div>
                  <span className="text-[#111827] font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual + Stats */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative min-h-90 sm:min-h-105 overflow-hidden rounded-2xl border-2 border-[#E5E7EB] sm:row-span-2">
                <Image
                  src={interiorPhoto}
                  alt="Interior del local de Optica Morea con estantes de anteojos"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  priority={false}
                />
              </div>
              <div className="relative min-h-50 overflow-hidden rounded-2xl border-2 border-[#E5E7EB]">
                <Image
                  src={storefrontPhoto}
                  alt="Frente del local de Optica Morea"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <div className="rounded-2xl bg-[#FFD600] p-6">
                <p className="text-sm uppercase tracking-widest text-[#111827]/70 font-black">
                  Nuestros espacios
                </p>
                <p className="mt-2 text-[#111827] font-medium leading-relaxed">
                  Un ambiente moderno y comodo para elegir tus anteojos con tranquilidad.
                </p>
              </div>
            </div>

            <div className="bg-[#111827] rounded-2xl p-8">
              <div className="grid grid-cols-1 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-6">
                    <div className="shrink-0 w-16 h-16 rounded-xl bg-[#FFD600]/25 flex items-center justify-center">
                      <stat.icon className="h-8 w-8 text-[#FFD600]" />
                    </div>
                    <div>
                      <p className="text-3xl font-black text-white">
                        {stat.value}
                      </p>
                      <p className="text-white/55 text-sm">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
