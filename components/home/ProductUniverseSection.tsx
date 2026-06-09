import Image from "next/image";
import Link from "next/link";

const productWorlds = [
  {
    title: "Steel Supply",
    subtitle: "Rebar, mesh, and structural steel materials.",
    image: "/product-universe/steel.png",
    href: "/store?category=steel",
  },
  {
    title: "Cement Materials",
    subtitle: "Cement products for construction and project supply.",
    image: "/product-universe/cement.png",
    href: "/store?category=cement",
  },
  {
    title: "Blocks & Masonry",
    subtitle: "Blocks, bricks, and masonry materials for building works.",
    image: "/product-universe/blocks.png",
    href: "/store?category=blocks",
  },
  {
    title: "Finishing Materials",
    subtitle: "Tiles, adhesives, insulation, and finishing supplies.",
    image: "/product-universe/finishing.png",
    href: "/store?category=finishing",
  },
  {
    title: "Tools & Site Supplies",
    subtitle: "Tools, safety items, consumables, and site essentials.",
    image: "/product-universe/tools.png",
    href: "/store?category=tools",
  },
  {
    title: "Project Bulk Supply",
    subtitle: "Quotation-based supply for companies and contractors.",
    image: "/product-universe/bulk-supply.png",
    href: "/store?category=bulk-supply",
  },
];

export default function ProductUniverseSection() {
  return (
    <section className="relative overflow-hidden bg-[#06131d] px-6 py-24 text-white">
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,106,0,0.10),transparent_30%)]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.45em] text-orange-500">
              Product Universe
            </p>

            <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
              Explore Materials
              <br />
              By Project Need.
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-8 text-white/60 lg:ml-auto">
            Browse construction materials through organized supply categories
            designed for contractors, procurement teams, and project buyers.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {productWorlds.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/40"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#06131d] via-[#06131d]/20 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-black">
                  {item.title}
                </h3>

                <p className="mt-3 text-white/55 leading-7">
                  {item.subtitle}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
                  View Category
                  <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}