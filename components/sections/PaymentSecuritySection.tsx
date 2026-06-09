const paymentMethods = [
  {
    title: "Bank Transfer",
    description:
      "Preferred for bulk orders, project supply, and company-to-company transactions.",
  },
  {
    title: "Quotation-Based Payment",
    description:
      "Payment terms can be confirmed after quotation approval, stock confirmation, and delivery agreement.",
  },
  {
    title: "Secure Checkout",
    description:
      "Online payment can be enabled for selected products, small orders, or approved clients.",
  },
];

export default function PaymentSecuritySection() {
  return (
    <section
      id="payment"
      className="relative overflow-hidden bg-[#070707] px-6 py-32 text-white"
    >
      <div className="absolute left-0 top-0 h-full w-1/2 bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-orange-500">
            Payment & Security
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Clear Payment Flow For Serious Buyers.
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            The platform supports a business-first buying journey where payment
            follows quotation, stock confirmation, delivery coordination, and
            final order approval.
          </p>

          <div className="mt-10 rounded-[2rem] border border-orange-500/30 bg-orange-500/10 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
              B2B Flow
            </p>
            <p className="mt-4 text-white/70">
              Inquiry → Quotation → Approval → Payment → Delivery Coordination
            </p>
          </div>
        </div>

        <div className="grid gap-5">
          {paymentMethods.map((method, index) => (
            <div
              key={method.title}
              className="rounded-[2rem] border border-white/10 bg-[#0b2433] p-8"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-orange-400">
                0{index + 1}
              </p>

              <h3 className="mt-5 text-2xl font-black">{method.title}</h3>

              <p className="mt-4 text-white/60">{method.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}