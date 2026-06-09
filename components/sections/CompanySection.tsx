export default function CompanySection() {
  return (
    <section id="company" className="relative overflow-hidden bg-[#070707] px-6 py-32 text-white">
      <div className="absolute left-0 top-0 h-full w-1/2 bg-orange-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.4em] text-orange-500">
          Company
        </p>

        <div className="mt-6 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              Supplying The Materials Behind Tomorrow’s Projects.
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/60">
              ALTASNIE is a Dubai-based building and construction materials
              trading company serving contractors, project buyers, developers,
              and business clients with a modern supply experience built around
              reliability, speed, and professional communication.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">
              Our Position
            </p>

            <h3 className="mt-4 text-3xl font-black text-orange-500">
              From Product Inquiry To Project Supply
            </h3>

            <p className="mt-5 leading-7 text-white/60">
              The website is designed around real business buying behavior:
              clients explore materials, request quotations, discuss quantities,
              confirm availability, and coordinate delivery through a clear
              professional workflow.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-[#0b2433] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
              01
            </p>
            <h3 className="mt-5 text-2xl font-bold">Business Buyers</h3>
            <p className="mt-4 text-white/60">
              Built for contractors, companies, project buyers, and professional
              procurement teams.
            </p>
          </div>

          <div className="rounded-3xl bg-[#0b2433] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
              02
            </p>
            <h3 className="mt-5 text-2xl font-bold">Material Supply</h3>
            <p className="mt-4 text-white/60">
              Focused on construction and building materials with a digital
              catalog and quotation-first buying journey.
            </p>
          </div>

          <div className="rounded-3xl bg-[#0b2433] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
              03
            </p>
            <h3 className="mt-5 text-2xl font-bold">Dubai Market Presence</h3>
            <p className="mt-4 text-white/60">
              A UAE-focused trading experience designed for serious buyers who
              need clarity, trust, and fast response.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}