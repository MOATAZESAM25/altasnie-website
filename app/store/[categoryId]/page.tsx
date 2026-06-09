import Image from "next/image";
import Link from "next/link";
import { storeCategories, storeProducts } from "@/data/storeData";

type CategoryPageProps = {
  params: Promise<{
    categoryId: string;
  }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categoryId } = await params;

  const category = storeCategories.find((item) => item.id === categoryId);
  const products = storeProducts.filter(
    (product) => product.categoryId === categoryId
  );

  if (!category) {
    return (
      <main className="min-h-screen bg-[#041522] px-8 py-24 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-5xl font-black">Category Not Found</h1>
          <Link
            href="/store"
            className="mt-8 inline-block rounded-full bg-[#ff6b00] px-8 py-4 font-bold"
          >
            Back To Store
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#041522] text-white">
      <section className="relative overflow-hidden px-8 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,106,0,0.16),transparent_32%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-6 text-sm uppercase tracking-[8px] text-[#ff6b00]">
              Product Category
            </p>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              {category.name}
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-gray-400">
              {category.description}
            </p>

            <Link
              href="/store"
              className="mt-10 inline-block rounded-full border border-white/20 px-8 py-4 font-bold"
            >
              Back To Categories
            </Link>
          </div>

          <div className="relative h-[420px] overflow-hidden rounded-[36px] border border-white/10">
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041522]/80 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="px-8 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-4 text-sm uppercase tracking-[7px] text-[#ff6b00]">
              Available Materials
            </p>

            <h2 className="text-4xl font-black md:text-6xl">
              Products In This Category
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03]"
              >
                <div className="relative h-44">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <p className="mb-3 text-sm uppercase tracking-[4px] text-[#ff6b00]">
                    {product.unit}
                  </p>

                  <h3 className="min-h-[64px] text-xl font-black">
                    {product.name}
                  </h3>

                  <p className="mt-4 font-bold text-gray-300">
                    {product.priceLabel}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/store/${category.id}/${product.id}`}
                    className="mt-6 block rounded-full bg-[#ff6b00] px-5 py-3 text-center font-bold"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}