import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06131d] text-white">
      <div className="mx-auto max-w-7xl px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <h3 className="text-3xl font-black text-[#ff6b00]">ALTASNIE</h3>
            <p className="mt-5 leading-7 text-white/60">
              Building & construction materials trading, project procurement,
              industrial supply, and logistics coordination across the UAE.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold">Quick Links</h4>
            <ul className="space-y-3 text-white/60">
              <li><Link href="/home">Home</Link></li>
              <li><Link href="/store">Store</Link></li>
              <li><Link href="/rfq">Request Quote</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold">Business Policies</h4>
            <ul className="space-y-3 text-white/60">
              <li><Link href="/payment-policy">Payment Policy</Link></li>
              <li><Link href="/return-policy">Return & Refund Policy</Link></li>
              <li><Link href="/delivery-policy">Delivery Policy</Link></li>
              <li><Link href="/terms">Terms & Conditions</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-bold">Contact Information</h4>
            <ul className="space-y-3 text-white/60">
              <li>P.O.BOX: 48221</li>
              <li>Al Karama</li>
              <li>OFFICE: SH-4-D44</li>
              <li>Dubai, UAE</li>
              <li>+971 54 488 0880</li>
              <li>+971 4 347 767</li>
              <li>info@altasnie.co</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-white/45">
            © 2026 ALTASNIE. All rights reserved.
          </p>

          <p className="text-sm text-white/45">
            Cash • Bank Transfer • Visa • Mastercard • Apple Pay
          </p>
        </div>
      </div>
    </footer>
  );
}