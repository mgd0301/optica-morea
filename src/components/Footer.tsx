import Link from "next/link"
import {  Mail, MapPin, Phone } from "lucide-react"
import { FiInstagram } from "react-icons/fi"
import Image from "next/image"
import logoOM from "@/assets/logoBocha.png"


export function Footer() {
  return (
    <footer className="bg-[#111827]">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo y descripcion */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative h-16 w-62 object-cover overflow-hidden">
                <Image
                  src={logoOM}
                  alt="Logo Optica Morea"
                  fill
                  className="object-cover invert"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  priority={false}
                />
              </div>
            </Link>
            <p className="text-sm text-white/55 leading-relaxed">
              Tu optica de confianza. Anteojos recetados, anteojos de sol, lentes de contacto y mas.
            </p>
          </div>

          {/* Enlaces */}
          <div>
            <h3 className="text-xs font-black text-[#FFD600] mb-4 uppercase tracking-[0.2em]">Navegacion</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-white/60 hover:text-white transition-colors py-2 inline-block">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="text-sm text-white/60 hover:text-white transition-colors py-2 inline-block">
                  Catalogo
                </Link>
              </li>
              <li>
                <Link href="/#nosotros" className="text-sm text-white/60 hover:text-white transition-colors py-2 inline-block">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/#servicios" className="text-sm text-white/60 hover:text-white transition-colors py-2 inline-block">
                  Servicios
                </Link>
              </li>
            </ul>
          </div>

          {/* Sucursales */}
          <div>
            <h3 className="text-xs font-black text-[#FFD600] mb-4 uppercase tracking-[0.2em]">Sucursales</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#FFD600] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white">9 de Julio 291</p>
                  <p className="text-sm text-white/55 flex items-center gap-1">
                    <Phone className="h-3 w-3" /> 3534117540
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#FFD600] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-white">Jose Ingenieros 244</p>
                  <p className="text-sm text-white/55 flex items-center gap-1">
                    <Phone className="h-3 w-3" /> 3534117494
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-xs font-black text-[#FFD600] mb-4 uppercase tracking-[0.2em]">Contacto</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:opticamorea@gmail.com"
                  className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-2 py-2"
                >
                  <Mail className="h-4 w-4 text-[#FFD600]" />
                  opticamorea@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/opticamorea"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-2 py-2"
                >
                  <FiInstagram className="h-4 w-4 text-[#FFD600]" />
                  @opticamorea
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15">
          <p className="text-center text-sm text-white/40">
            {new Date().getFullYear()} Optica Morea. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
