export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#071d2b]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-lg font-bold tracking-widest text-orange-500">
            ALTASNIE
          </h1>
          <p className="text-xs text-white/60">
            Building & Construction Materials Trading
          </p>
        </div>

        <nav className="hidden gap-6 text-sm text-white/70 md:flex">
          <a href="#company">Company</a>
          <a href="#products">Products</a>
          <a href="#payment">Payment</a>
          <a href="#policies">Policies</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black"
        >
          Request Quote
        </a>
      </div>
    </header>
  );
}