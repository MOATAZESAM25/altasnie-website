const productZones = [
  {
    number: "01",
    title: "Cement & Concrete",
    description:
      "Core materials for construction, foundations, structural works, and project supply.",
    items: ["Cement", "Ready Mix", "Concrete Products"],
  },
  {
    number: "02",
    title: "Steel & Reinforcement",
    description:
      "Steel materials for contractors, structural works, and large construction projects.",
    items: ["Rebar", "Steel Mesh", "Structural Steel"],
  },
  {
    number: "03",
    title: "Blocks & Masonry",
    description:
      "Blocks, masonry materials, and wall construction supplies for building projects.",
    items: ["Concrete Blocks", "Interlock", "Bricks"],
  },
  {
    number: "04",
    title: "Finishing Materials",
    description:
      "Materials for finishing stages, interior works, commercial spaces, and project delivery.",
    items: ["Tiles", "Adhesives", "Insulation"],
  },
  {
    number: "05",
    title: "Tools & Site Supplies",
    description:
      "Essential tools, consumables, and site supply items for daily construction operations.",
    items: ["Tools", "Safety Items", "Consumables"],
  },
  {
    number: "06",
    title: "Project Bulk Supply",
    description:
      "Quotation-based supply for companies, contractors, and project procurement teams.",
    items: ["Bulk Orders", "RFQ", "Delivery Coordination"],
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="relative overflow-hidden bg-black px-6 py-32 text-white">
      <div className="absolute right-0 top-0 h-full w-1/2 bg-orange-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-orange-500">
              Materials Universe
            </p>

            <h2 className="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
              Explore Materials By Project Need, Not By Static Categories.
            </h2>
          </div>

          <p className="max-w-md text-white/60">
            The product experience is designed for business buyers who need
            materials, quantities, availability, quotation, and delivery
            coordination.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {productZones.map((zone) => (
            <div
              key={zone.title}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b2433] p-8 transition duration-500 hover:-translate-y-2 hover:border-orange-500/50"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/10 transition duration-500 group-hover:bg-orange-500/20" />

              <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                {zone.number}
              </p>

              <h3 className="mt-6 text-2xl font-black">{zone.title}</h3>

              <p className="mt-4 min-h-20 text-white/60">
                {zone.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {zone.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/60"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <button className="mt-8 rounded-full bg-white px-5 py-3 text-sm font-bold text-black transition group-hover:bg-orange-500 group-hover:text-white">
                Request Quotation
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}