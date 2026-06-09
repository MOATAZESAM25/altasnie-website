import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#041522] px-8 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="mb-6 text-sm uppercase tracking-[8px] text-[#ff6b00]">
              Contact Sales Team
            </p>

            <h1 className="max-w-3xl text-5xl font-black leading-tight md:text-7xl">
              Let’s Discuss Your Construction Supply Needs.
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-gray-400">
              Contact ALTASNIE for material supply, project quotations,
              delivery coordination, and business procurement support across
              the UAE.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/rfq"
                className="rounded-full bg-[#ff6b00] px-8 py-4 font-bold"
              >
                Request Quotation
              </Link>

              <a
                href="mailto:info@altasnie.co"
                className="rounded-full border border-white/20 px-8 py-4 font-bold"
              >
                Email Sales Team
              </a>
            </div>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-white/[0.04] p-8 md:p-10">
            <h2 className="text-3xl font-black">ALTASNIE Contact Details</h2>

            <div className="mt-8 grid gap-5">
              {[
                ["P.O.BOX", "48221"],
                ["Area", "Al Karama"],
                ["Office", "SH-4-D44"],
                ["Location", "Dubai, United Arab Emirates"],
                ["Mobile", "+971 54 488 0880"],
                ["Landline", "+971 4 347 767"],
                ["Email", "info@altasnie.co"],
                ["Business Hours", "Monday - Saturday, 08:00 AM - 06:00 PM"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5"
                >
                  <p className="text-sm uppercase tracking-[4px] text-[#ff6b00]">
                    {label}
                  </p>
                  <p className="mt-3 text-lg text-gray-200">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Project Quotations",
              text: "Send material quantities, delivery area, and project requirements for review.",
            },
            {
              title: "Bulk Supply",
              text: "Coordinate construction material supply for contractors and companies.",
            },
            {
              title: "Delivery Coordination",
              text: "Discuss site access, logistics, and delivery scheduling requirements.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[28px] border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-2xl font-black">{item.title}</h3>
              <p className="mt-4 leading-7 text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}