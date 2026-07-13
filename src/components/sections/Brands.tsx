const brands = [
  "Vulk",
  "Rusty",
  "360°",
  "Prüne",
  "Mistral",
  "Usual",
  "Polo",
]

export function Brands() {
  return (
    <section className="py-16 bg-[#111827] overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-xs text-[#FFD600] mb-10 uppercase tracking-[0.3em] font-black">
          Trabajamos con las mejores marcas
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-5">
          {brands.map((brand, index) => (
            <span
              key={index}
              className="text-xl font-serif text-white/50 hover:text-[#FFD600] hover:scale-110 transition-all duration-200 cursor-default"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
