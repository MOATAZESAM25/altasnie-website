import Image from "next/image";
import Link from "next/link";
import { storeCategories } from "@/data/storeData";

export default function CategoryGrid() {
  return (
    <section id="categories" className="bg-[#041522] px-8 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[7px] text-[#ff6b00]">
              Product Categories
            </p>

            <h2 className="text-4xl font-black md:text-6xl">
              Browse By Material Category
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-8 text-gray-400">
            Organized for construction companies, procurement teams, and
            project buyers who need fast category access.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {storeCategories.map((category) => (
            <Link
              key={category.id}
              href={`/store/${category.id}`}
              className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] transition hover:-translate-y-2 hover:border-[#ff6b00]/50"
            >
              <div className="relative h-56">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover opacity-85 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041522] via-[#041522]/25 to-transparent" />
              </div>

              <div className="p-7">
                <div className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#ff6b00]">
                  {category.productCount} Products
                </div>

                <h3 className="text-2xl font-black">{category.name}</h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {category.description}
                </p>

                <p className="mt-6 text-sm font-bold uppercase tracking-[4px] text-[#ff6b00]">
                  View Category →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}