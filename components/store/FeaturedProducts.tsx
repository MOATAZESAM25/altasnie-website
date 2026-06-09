import Image from "next/image";
import Link from "next/link";
import { storeProducts, storeCategories } from "@/data/storeData";

type FeaturedProductsProps = {
  selectedCategory?: string;
};

export default function FeaturedProducts({
  selectedCategory,
}: FeaturedProductsProps) {
  const filteredProducts = selectedCategory
    ? storeProducts.filter((product) => product.categoryId === selectedCategory)
    : storeProducts;

  const categoryName = storeCategories.find(
    (category) => category.id === selectedCategory
  )?.name;

  return (
    <section className="bg-[#041522] px-8 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="mb-4 text-sm uppercase tracking-[7px] text-[#ff6b00]">
            Featured Materials
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            {categoryName || "Frequently Requested Products"}
          </h2>

          {selectedCategory && (
            <Link
              href="/store"
              className="mt-6 inline-block text-sm font-bold uppercase tracking-[4px] text-[#ff6b00]"
            >
              View All Products →
            </Link>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product) => (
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
                  href={`/store/${product.id}`}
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
  );
}