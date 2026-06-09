export default function PaymentPolicyPage() {
  return (
    <main className="min-h-screen bg-[#041522] px-8 py-24 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-6 text-sm uppercase tracking-[8px] text-[#ff6b00]">
          Payment Policy
        </p>

        <h1 className="text-5xl font-black leading-tight md:text-7xl">
          Payment Terms & Accepted Methods
        </h1>

        <div className="mt-12 space-y-8 text-lg leading-8 text-gray-300">
          <p>
            ALTASNIE accepts payments through approved methods including cash,
            bank transfer, Visa, Mastercard, Apple Pay, and secure online
            payment gateway options where available.
          </p>

          <p>
            For quotation-based orders, payment terms are confirmed after review
            of the order value, delivery requirements, product availability, and
            project conditions.
          </p>

          <p>
            Bank transfer details, invoice references, and payment confirmation
            instructions will be provided after quotation approval.
          </p>

          <p>
            Orders may be processed only after payment confirmation, unless
            alternative credit or corporate terms are approved in writing.
          </p>
        </div>
      </div>
    </main>
  );
}