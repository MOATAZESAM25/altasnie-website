type RFQPageProps = {
  searchParams: Promise<{
    product?: string;
  }>;
};

export default async function RFQPage({ searchParams }: RFQPageProps) {
  const params = await searchParams;
  const selectedProduct = params.product || "";

  return (
    <main className="min-h-screen bg-[#041522] text-white">
      <div className="mx-auto max-w-7xl px-8 py-24">
        <div className="mb-16">
          <p className="mb-6 text-sm uppercase tracking-[8px] text-[#ff6b00]">
            Request For Quotation
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            Submit Your Project Supply Request
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-gray-400">
            Submit your material requirements, quantities, delivery location,
            and project details.
          </p>
        </div>

        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >
          <input
            type="hidden"
            name="access_key"
            value="38bd2f96-7a04-44b4-ac74-96de90779648"
          />

          <input
            type="hidden"
            name="subject"
            value="New RFQ Request - ALTASNIE Website"
          />

          <input type="hidden" name="from_name" value="ALTASNIE Website RFQ" />

          <div className="grid gap-8 md:grid-cols-2">
            <input
              name="Company Name"
              required
              type="text"
              placeholder="Company Name"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
            />

            <input
              name="Contact Person"
              required
              type="text"
              placeholder="Contact Person"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
            />

            <input
              name="email"
              required
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
            />

            <input
              name="Phone Number"
              required
              type="text"
              placeholder="Phone Number"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
            />

            <select
              name="Project Type"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
            >
              <option>Residential Project</option>
              <option>Commercial Project</option>
              <option>Industrial Project</option>
              <option>Infrastructure Project</option>
            </select>

            <select
              name="Delivery Emirate"
              className="w-full rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
            >
              <option>Dubai</option>
              <option>Abu Dhabi</option>
              <option>Sharjah</option>
              <option>Ajman</option>
              <option>Ras Al Khaimah</option>
              <option>Fujairah</option>
            </select>
          </div>

          <textarea
            name="Required Materials"
            required
            rows={5}
            placeholder="Required Materials"
            defaultValue={selectedProduct ? `Product: ${selectedProduct}` : ""}
            className="mt-8 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
          />

          <textarea
            name="Estimated Quantities"
            required
            rows={4}
            placeholder="Estimated Quantities"
            className="mt-8 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
          />

          <textarea
            name="Project Details"
            required
            rows={6}
            placeholder="Project Details"
            className="mt-8 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-5 py-4 outline-none"
          />

          <div className="mt-10 flex gap-4">
            <button
              type="submit"
              className="rounded-full bg-[#ff6b00] px-10 py-4 text-lg font-bold"
            >
              Submit RFQ
            </button>

            <button
              type="reset"
              className="rounded-full border border-white/20 px-10 py-4"
            >
              Clear Form
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}