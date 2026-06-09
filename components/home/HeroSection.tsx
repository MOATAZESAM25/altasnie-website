import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Steel",
    subtitle: "Rebar & structural supply",
    image: "/categories/steel.png",
    href: "/store?category=steel",
  },
  {
    title: "Cement",
    subtitle: "Bulk cement materials",
    image: "/categories/cement.png",
    href: "/store?category=cement",
  },
  {
    title: "Blocks",
    subtitle: "Masonry & block supply",
    image: "/categories/blocks.png",
    href: "/store?category=blocks",
  },
  {
    title: "Finishing",
    subtitle: "Finishing materials",
    image: "/categories/finishing.png",
    href: "/store?category=finishing",
  },
];

const stats = [
  "Construction Materials",
  "Bulk Orders",
  "Project Supply",
  "Fast Quotation",
  "UAE Coverage",
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#06131d] px-6 py-8 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_36%,rgba(255,106,0,0.2),transparent_27%),radial-gradient(circle_at_18%_86%,rgba(14,165,233,0.14),transparent_34%)]" />

      <div className="absolute inset-0 opacity-[0.065]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.48em] text-orange-500 md:text-sm">
              ALTASNIE Industrial Supply Network
            </p>

            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[0.98] md:text-5xl xl:text-6xl">
              Building The Future Of Construction Supply.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 md:text-lg">
              A Dubai-based building and construction materials trading company
              serving contractors, companies, project buyers, and procurement
              teams with a quotation-first supply experience.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-semibold text-orange-400">
              <span>Steel</span>
              <span className="text-white/25">•</span>
              <span>Cement</span>
              <span className="text-white/25">•</span>
              <span>Blocks</span>
              <span className="text-white/25">•</span>
              <span>Finishing Materials</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-white/70">
              <span>✓ UAE Based</span>
              <span>✓ Project Supply</span>
              <span>✓ Bulk Orders</span>
              <span>✓ Fast Quotation</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/store"
                className="rounded-full bg-orange-500 px-7 py-3.5 font-bold text-white shadow-[0_0_35px_rgba(255,106,0,0.25)] transition hover:bg-orange-600"
              >
                Open Store
              </Link>

              <Link
                href="#rfq"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 font-bold text-white backdrop-blur transition hover:border-orange-500 hover:text-orange-400"
              >
                Request Quotation
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-orange-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-orange-400">
                    Industrial Hub
                  </p>
                  <h2 className="mt-1 text-2xl font-black">
                    Supply Categories
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10">
                  <span className="text-lg font-black text-orange-400">A</span>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {categories.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-black/25 transition hover:-translate-y-1 hover:border-orange-500/60"
                  >
                    <div className="relative h-24">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover opacity-95 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    </div>

                    <div className="p-4">
                      <p className="text-lg font-bold">{item.title}</p>
                      <p className="mt-1 text-sm text-white/45">
                        {item.subtitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-5">
          {stats.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-sm font-semibold text-white/65 backdrop-blur"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}