const advantages = [
  {
    number: "01",
    title: "Project Supply",
    text: "Built for contractors, project buyers, and companies requiring dependable material sourcing and delivery.",
  },
  {
    number: "02",
    title: "Quotation First",
    text: "Receive structured quotations based on quantities, locations, specifications, and project requirements.",
  },
  {
    number: "03",
    title: "Material Focus",
    text: "Specialized in construction materials including steel, cement, blocks, finishing products, and project supplies.",
  },
  {
    number: "04",
    title: "UAE Coverage",
    text: "Serving contractors and business buyers across Dubai and the United Arab Emirates.",
  },
];

export default function WhyAltasnieSection() {
  return (
    <section className="relative overflow-hidden bg-[#06131d] py-28 text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,106,0,0.12),transparent_30%)]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-8">
        {/* Header */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.45em] text-orange-500">
              Why Altasnie
            </p>

            <h2 className="mt-6 max-w-xl text-5xl font-black leading-tight lg:text-6xl">
              Built For Serious
              <br />
              Construction Buyers.
            </h2>
          </div>

          <div className="max-w-xl lg:ml-auto">
            <p className="text-lg leading-9 text-white/65">
              ALTASNIE is designed for contractors, procurement teams,
              developers, and project buyers who require a professional,
              quotation-driven construction supply experience rather than
              traditional retail purchasing.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {advantages.map((item) => (
            <div
              key={item.number}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/40"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-500/10 blur-3xl transition-all duration-300 group-hover:bg-orange-500/20" />

              <span className="text-sm font-semibold tracking-[0.4em] text-orange-500">
                {item.number}
              </span>

              <h3 className="mt-8 text-3xl font-black leading-tight">
                {item.title}
              </h3>

              <p className="mt-6 leading-8 text-white/55">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}