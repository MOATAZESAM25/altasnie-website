const policies = [
  {
    title: "Quotation Policy",
    description:
      "Prices for bulk and project supply are confirmed through official quotations based on quantity, availability, and delivery location.",
  },
  {
    title: "Payment Policy",
    description:
      "Orders may require advance payment, bank transfer confirmation, or agreed payment terms before processing and delivery.",
  },
  {
    title: "Delivery Policy",
    description:
      "Delivery timelines depend on stock availability, order size, site access, and delivery coordination with the client.",
  },
  {
    title: "Return & Replacement Policy",
    description:
      "Returns or replacements are reviewed based on product condition, delivery status, supplier terms, and approved business policy.",
  },
  {
    title: "VAT & Invoice Policy",
    description:
      "Commercial invoices should clearly show product value, applicable VAT, and order details for company records.",
  },
  {
    title: "Product Availability",
    description:
      "Product availability may vary and is confirmed before quotation approval or final order processing.",
  },
];

export default function PoliciesSection() {
  return (
    <section
      id="policies"
      className="relative overflow-hidden bg-black px-6 py-32 text-white"
    >
      <div className="absolute right-0 top-0 h-full w-1/2 bg-orange-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-sm uppercase tracking-[0.4em] text-orange-500">
            Business Terms Center
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Clear Terms For Professional Construction Supply.
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            The website should clearly explain the commercial rules behind
            quotation, payment, delivery, returns, invoices, and availability so
            buyers understand the process before placing an inquiry.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {policies.map((policy, index) => (
            <div
              key={policy.title}
              className="rounded-[2rem] border border-white/10 bg-[#0b2433] p-8 transition duration-500 hover:border-orange-500/50"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                0{index + 1}
              </p>

              <h3 className="mt-5 text-2xl font-black">{policy.title}</h3>

              <p className="mt-4 text-white/60">{policy.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}