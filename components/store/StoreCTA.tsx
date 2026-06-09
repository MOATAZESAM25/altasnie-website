import Link from "next/link";

export default function StoreCTA() {
  return (
    <section className="bg-[#041522] px-8 py-24 text-white">
      <div className="mx-auto max-w-7xl rounded-[36px] border border-[#ff6b00]/20 bg-[#ff6b00]/10 p-12 text-center">
        <p className="mb-5 text-sm uppercase tracking-[7px] text-[#ff6b00]">
          Project Procurement
        </p>

        <h2 className="mx-auto max-w-4xl text-4xl font-black md:text-6xl">
          Need Bulk Quantities Or Project Pricing?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">
          Submit your material list, quantities, delivery location, and project
          details to receive a quotation.
        </p>

        <Link
          href="/rfq"
          className="mt-10 inline-block rounded-full bg-[#ff6b00] px-10 py-4 font-bold"
        >
          Request Project Quote
        </Link>
      </div>
    </section>
  );
}