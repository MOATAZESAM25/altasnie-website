import Image from "next/image";
import Link from "next/link";
import { storeCategories, storeProducts } from "@/data/storeData";

type ProductDetailsPageProps = {
  params: Promise<{
    categoryId: string;
    productId: string;
  }>;
};

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { categoryId, productId } = await params;

  const category = storeCategories.find((item) => item.id === categoryId);
  const product = storeProducts.find(
    (item) => item.id === productId && item.categoryId === categoryId
  );

  if (!category || !product) {
    return (
      <main className="min-h-screen bg-[#041522] px-8 py-24 text-white">
        <h1 className="text-5xl font-black">Product Not Found</h1>
        <Link
          href="/store"
          className="mt-8 inline-block rounded-full bg-[#ff6b00] px-8 py-4 font-bold"
        >
          Back To Store
        </Link>
      </main>
    );
  }

  const specs = [
    ["Category", category.name],
    ["Unit", product.unit],
    ["Pricing", product.priceLabel],
    ["Supply Type", "Quotation-Based"],
    ["Availability", "Subject to stock and project quantity"],
    ["Delivery", "UAE delivery coordination available"],
  ];

  const applications = [
    "Construction projects",
    "Contractor procurement",
    "Bulk material supply",
    "Residential and commercial works",
    "Project-based delivery planning",
  ];

  const deliveryNotes = [
    "Final price depends on quantity, delivery location, and availability.",
    "Delivery schedule is confirmed after quotation approval.",
    "Site access and unloading requirements should be shared before delivery.",
    "Bulk orders may require advance confirmation or partial delivery planning.",
  ];

  return (
    <main className="min-h-screen bg-[#041522] text-white">
      <section className="mx-auto grid max-w-7xl gap-12 px-8 py-24 lg:grid-cols-2 lg:items-center">
        <div className="relative h-[520px] overflow-hidden rounded-[36px] border border-white/10">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041522]/80 via-transparent to-transparent" />
        </div>

        <div>
          <p className="mb-5 text-sm uppercase tracking-[8px] text-[#ff6b00]">
            {category.name}
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            {product.name}
          </h1>

          <div className="mt-8 flex flex-wrap gap-3">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            This product is available for quotation-based procurement. Final
            pricing depends on quantity, delivery location, availability,
            specifications, and project requirements.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-sm uppercase tracking-[4px] text-[#ff6b00]">
                Unit
              </p>
              <p className="mt-3 text-2xl font-bold">{product.unit}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-sm uppercase tracking-[4px] text-[#ff6b00]">
                Pricing
              </p>
              <p className="mt-3 text-2xl font-bold">{product.priceLabel}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/rfq?product=${encodeURIComponent(product.name)}`}
              className="rounded-full bg-[#ff6b00] px-10 py-4 text-lg font-bold"
            >
              Request Quote For This Product
            </Link>

            <Link
              href={`/store/${category.id}`}
              className="rounded-full border border-white/20 px-10 py-4 text-lg font-bold"
            >
              Back To Category
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-8 pb-24">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8">
            <p className="mb-5 text-sm uppercase tracking-[6px] text-[#ff6b00]">
              Specifications
            </p>

            <div className="space-y-4">
              {specs.map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-6 border-b border-white/10 pb-4"
                >
                  <span className="text-gray-400">{label}</span>
                  <span className="text-right font-semibold text-white">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8">
            <p className="mb-5 text-sm uppercase tracking-[6px] text-[#ff6b00]">
              Applications
            </p>

            <div className="space-y-4">
              {applications.map((item) => (
                <div key={item} className="flex gap-4">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#ff6b00]" />
                  <p className="leading-7 text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8">
            <p className="mb-5 text-sm uppercase tracking-[6px] text-[#ff6b00]">
              Delivery Notes
            </p>

            <div className="space-y-4">
              {deliveryNotes.map((item) => (
                <div key={item} className="flex gap-4">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#ff6b00]" />
                  <p className="leading-7 text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}