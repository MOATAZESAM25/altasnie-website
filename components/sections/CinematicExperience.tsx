"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CinematicExperience() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1500),
      setTimeout(() => setStage(3), 2700),
      setTimeout(() => setStage(4), 5000),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#06131d] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.22),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(14,165,233,0.16),transparent_35%)]" />

      <div className="absolute inset-0 opacity-[0.08]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/2 top-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-500/25" />
        <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-white/10" />
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-500/35" />
      </div>

      <div className="absolute left-0 top-1/2 h-[1px] w-full bg-gradient-to-r from-transparent via-orange-500/70 to-transparent" />
      <div className="absolute left-1/2 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-orange-500/40 to-transparent" />

      <div className="absolute -left-40 top-1/3 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="absolute -right-40 bottom-1/3 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />

      <section className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <div
            className={`mx-auto mb-10 flex justify-center transition-all duration-1000 ${
              stage >= 1
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-8 scale-95 opacity-0"
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-orange-500/30 blur-3xl" />
              <img
                src="/altasnie-logo.png"
                alt="ALTASNIE Logo"
                className="relative h-44 w-auto brightness-125 contrast-125 drop-shadow-[0_0_55px_rgba(255,106,0,0.55)]"
              />
            </div>
          </div>

          <p
            className={`text-sm uppercase tracking-[0.75em] text-orange-500 transition-all duration-1000 ${
              stage >= 2
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            Digital Construction Experience
          </p>

          <h1
            className={`mt-7 text-6xl font-black tracking-[0.35em] transition-all duration-1000 md:text-8xl ${
              stage >= 3
                ? "scale-100 opacity-100 blur-0"
                : "scale-95 opacity-0 blur-md"
            }`}
          >
            ALTASNIE
          </h1>

          <p
            className={`mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/65 transition-all duration-1000 ${
              stage >= 3
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            Building & Construction Materials Trading
          </p>

          <p
            className={`mt-10 text-sm uppercase tracking-[0.45em] text-white/45 transition-all duration-1000 ${
              stage >= 4 ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
          >
            Choose Your Experience
          </p>

          <div
            className={`mt-6 flex flex-wrap justify-center gap-4 transition-all duration-1000 ${
              stage >= 4
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-8 opacity-0"
            }`}
          >
            <Link
              href="/home"
              className="rounded-full bg-orange-500 px-10 py-4 font-bold text-white shadow-[0_0_50px_rgba(255,106,0,0.4)] transition hover:bg-orange-600"
            >
              Enter Website
            </Link>

            <Link
              href="/store"
              className="rounded-full border border-white/20 bg-white/5 px-10 py-4 font-bold text-white backdrop-blur transition hover:border-orange-500 hover:text-orange-400"
            >
              Open Store
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}