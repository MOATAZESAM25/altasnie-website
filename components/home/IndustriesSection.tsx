import Image from "next/image";

const industries = [
  {
    title: "Contractors",
    text: "Reliable supply support for contractors handling daily site requirements and project execution.",
    image: "/industries/contractors.png",
  },
  {
    title: "Developers",
    text: "Construction material sourcing for residential, commercial, and mixed-use development projects.",
    image: "/industries/developers.png",
  },
  {
    title: "Construction Companies",
    text: "Bulk material coordination for companies managing multiple sites and project phases.",
    image: "/industries/construction-company.png",
  },
  {
    title: "Government Projects",
    text: "Supply support for infrastructure, public works, road, and large-scale development requirements.",
    image: "/industries/government-projects.png",
  },
  {
    title: "Procurement Teams",
    text: "A quotation-first experience designed for purchasing teams that need clarity and fast response.",
    image: "/industries/procurement.png",
  },
  {
    title: "Industrial Facilities",
    text: "Materials and site supply support for factories, warehouses, and industrial construction needs.",
    image: "/industries/industrial-facility.png",
  },
];

export default function IndustriesSection() {
  return (
    <section className="relative overflow-hidden bg-[#06131d] px-6 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(255,106,0,0.10),transparent_30%)]" />

      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.45em] text-orange-500">
              Industries We Serve
            </p>

            <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
              Built Around Real Construction Buyers.
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-8 text-white/60 lg:ml-auto">
            ALTASNIE supports the companies, teams, and project stakeholders
            who need dependable construction material supply and professional
            quotation coordination.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((item, index) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/40"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover opacity-85 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06131d] via-[#06131d]/25 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-bold tracking-[0.25em] text-orange-400 backdrop-blur">
                  0{index + 1}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-black">{item.title}</h3>

                <p className="mt-3 leading-7 text-white/55">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}