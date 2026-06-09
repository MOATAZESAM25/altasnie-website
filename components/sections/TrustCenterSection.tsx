const credentials = [
  {
    label: "Trade License",
    value: "1308947",
  },
  {
    label: "Commercial Register",
    value: "2220832",
  },
  {
    label: "DCCI Membership",
    value: "517950",
  },
  {
    label: "Company Type",
    value: "Single Owner LLC",
  },
];

export default function TrustCenterSection() {
  return (
    <section className="relative overflow-hidden bg-[#06131d] px-6 py-32 text-white">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-sm uppercase tracking-[0.4em] text-orange-500">
            Trust Center
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Verified Business Information & Corporate Credentials
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            Transparency builds confidence. Our business information,
            registration details, and commercial credentials are available to
            help buyers, contractors, and procurement teams verify the company.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {credentials.map((item) => (
            <div
              key={item.label}
              className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                {item.label}
              </p>

              <h3 className="mt-5 text-3xl font-black">
                {item.value}
              </h3>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] bg-[#0b2433] p-8">
            <h3 className="text-2xl font-black">
              Licensed Activity
            </h3>

            <p className="mt-4 text-white/60">
              Building & Construction Materials Trading
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#0b2433] p-8">
            <h3 className="text-2xl font-black">
              Location
            </h3>

            <p className="mt-4 text-white/60">
              Dubai, United Arab Emirates
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#0b2433] p-8">
            <h3 className="text-2xl font-black">
              Business Focus
            </h3>

            <p className="mt-4 text-white/60">
              Construction materials supply, contractor support,
              project procurement, and business-to-business trading.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-[2rem] border border-orange-500/20 bg-orange-500/10 p-8">
          <h3 className="text-2xl font-black">
            Corporate Verification
          </h3>

          <p className="mt-4 text-white/70">
            Official company documentation, registration details,
            and supporting credentials can be provided upon request
            for commercial verification and procurement onboarding.
          </p>
        </div>
      </div>
    </section>
  );
}