import Link from "next/link";

export default function StoreHero() {
  return (
    <section className="relative overflow-hidden bg-[#041522] px-8 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,106,0,0.16),transparent_32%)]" />

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-6 text-sm uppercase tracking-[8px] text-[#ff6b00]">
          ALTASNIE Store
        </p>

        <h1 className="max-w-5xl text-5xl font-black leading-tight md:text-7xl">
          Construction Materials Catalog For Project Buyers.
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-gray-400">
          Explore building materials, industrial supplies, site essentials, and
          RFQ-based procurement categories for contractors and companies.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/rfq"
            className="rounded-full bg-[#ff6b00] px-8 py-4 font-bold text-white"
          >
            Request Quote
          </Link>

          <a
            href="#categories"
            className="rounded-full border border-white/20 px-8 py-4 font-bold text-white"
          >
            Browse Categories
          </a>
        </div>
      </div>
    </section>
  );
}