import Link from "next/link";

export default function RFQSection() {
  return (
    <section
      id="rfq"
      className="relative overflow-hidden bg-[#06131d] px-6 py-28 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,106,0,0.15),transparent_35%)]" />

      <div className="absolute inset-0 opacity-[0.04]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-xl md:p-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm uppercase tracking-[0.45em] text-orange-500">
              Request For Quotation
            </p>

            <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Ready To Start Your Project Supply Request?
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">
              Submit your material requirements, quantities, delivery location,
              and project details. Our team will review your request and prepare
              a professional quotation.
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-2xl font-black text-orange-500">01</div>
                <p className="mt-3 text-sm text-white/60">
                  Submit Requirements
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-2xl font-black text-orange-500">02</div>
                <p className="mt-3 text-sm text-white/60">
                  Quotation Review
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-2xl font-black text-orange-500">03</div>
                <p className="mt-3 text-sm text-white/60">
                  Order Confirmation
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-2xl font-black text-orange-500">04</div>
                <p className="mt-3 text-sm text-white/60">
                  Delivery Coordination
                </p>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link
                href="/rfq"
                className="rounded-full bg-orange-500 px-8 py-4 font-bold text-white shadow-[0_0_35px_rgba(255,106,0,0.25)] transition hover:bg-orange-600"
              >
                Request Quotation
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold text-white backdrop-blur transition hover:border-orange-500"
              >
                Contact Sales Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}