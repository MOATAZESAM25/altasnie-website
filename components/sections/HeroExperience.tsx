"use client";

import dynamic from "next/dynamic";

const ConstructionWorld = dynamic(
  () => import("@/components/3d/ConstructionWorld"),
  { ssr: false }
);

export default function HeroExperience() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#06131d] pt-24">
      <div className="absolute inset-y-0 right-0 w-full opacity-100 md:w-[58%]">
        <ConstructionWorld />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#06131d] via-[#06131d]/85 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#070707]" />

      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-yellow-400">
              Interactive 3D Commerce Experience
            </p>

            <h2 className="text-5xl font-black leading-tight text-white md:text-7xl">
              Building Materials Supply Through A Cinematic Digital Experience
            </h2>

            <p className="mt-6 max-w-2xl text-lg text-white/70">
              ALTASNIE delivers construction and building materials for companies,
              contractors, project buyers, and trade clients across Dubai and the UAE.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-full bg-yellow-400 px-8 py-4 font-bold text-black"
              >
                Explore Products
              </a>

              <a
                href="#company"
                className="rounded-full border border-white/20 px-8 py-4 font-bold text-white"
              >
                Enter Business Center
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}