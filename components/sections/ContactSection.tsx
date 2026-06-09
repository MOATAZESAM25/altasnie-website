const inquiryTypes = [
  "Bulk Materials Supply",
  "Project Quotation",
  "Product Availability",
  "Delivery Coordination",
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#070707] px-6 py-32 text-white"
    >
      <div className="absolute left-0 top-0 h-full w-1/2 bg-orange-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-orange-500">
            Request Quotation Center
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Tell Us What Your Project Needs.
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            Submit your material requirements, quantities, delivery location,
            and project details. Our team can review the inquiry and prepare a
            quotation based on availability and supply conditions.
          </p>

          <div className="mt-10 space-y-3 text-white/60">
            <p>ALTASNIE FOR BUILDING & CONSTRUCTION MATERIALS TRADING CO. L.L.C</p>
            <p>Dubai, United Arab Emirates</p>
            <p>Phone: +971 54 488 0880</p>
            <p>Email: info@altasnie.co</p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-[#0b2433] p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
            Inquiry Type
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {inquiryTypes.map((type) => (
              <button
                key={type}
                className="rounded-2xl border border-white/10 px-5 py-4 text-left text-sm text-white/70 transition hover:border-orange-500 hover:text-white"
              >
                {type}
              </button>
            ))}
          </div>

          <form className="mt-8 grid gap-4">
            <input
              className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none placeholder:text-white/30"
              placeholder="Company / Client Name"
            />

            <input
              className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none placeholder:text-white/30"
              placeholder="Phone Number"
            />

            <input
              className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none placeholder:text-white/30"
              placeholder="Email Address"
            />

            <textarea
              className="min-h-36 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none placeholder:text-white/30"
              placeholder="Required materials, quantities, delivery area, and project details"
            />

            <button
              type="button"
              className="rounded-full bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Submit Quotation Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}