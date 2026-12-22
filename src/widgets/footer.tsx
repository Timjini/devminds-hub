import { academyItems, footerItems } from "@/app/data/temp";
import Image from "next/image";
import Link from "next/link";

export default async function Footer(){
  return (
    <footer className="relative bg-black text-white overflow-hidden border-t border-red-900/30">
      {/* 1. BIG ENERGY BACKGROUND TEXT */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none select-none overflow-hidden opacity-5">
        <h2 className="font-aldrich text-[20vw] leading-none uppercase font-black -ml-4 mt-10">
          PERFORMANCE
        </h2>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* LOGO & TAGLINE */}
          <div className="md:col-span-5 space-y-6">
            <Link
              href="/"
              className="inline-block transform hover:scale-105 transition-transform"
            >
              <Image
                width={150}
                height={50}
                src="https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/dcpa/dcpa-logo.png"
                alt="Chambers For Sport"
                className="brightness-0 invert"
              />
            </Link>
            <p className="font-sans text-stone-400 max-w-sm text-lg leading-relaxed">
              Founded by Olympian{" "}
              <span className="text-brand-primary font-bold">Dwain Chambers</span>.
              Bridging the gap between raw talent and elite performance.
            </p>

            {/* SOCIALS */}
            <div className="flex space-x-4">
              {[
                {
                  name: "Instagram",
                  image:"https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/dcpa/instagram.svg",
                  url: "https://www.instagram.com/dcpacademy",
                },
                {
                  name: "Facebook",
                  image:"https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/dcpa/facebook.svg",
                  url: "https://www.facebook.com/chambersforsport/",
                },

                {
                  name: "LinkedIn",
                  image:"https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/dcpa/linkedin.png",
                  url: "https://www.linkedin.com/company/dwain-chambers-performance-academy",
                }
              ].map((social) => (
                <Link
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  className="h-10 w-10 rounded-full bg-stone-900 flex items-center justify-center hover:opacity-50 transition-all duration-300"
                >
                  <span className="sr-only">{social.name}</span>
                  <Image src={social.image} alt={social.name} className="" width={30} height={30} />
                </Link>
              ))}
            </div>
          </div>

          {/* QUICK LINKS SECTION */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* COLUMN 1: NAVIGATION */}
            <div className="space-y-4">
              <h3 className="font-aldrich text-brand-primary uppercase tracking-widest font-bold">
                Navigation
              </h3>
              <ul className="space-y-3">
                {footerItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.url}
                      className="text-stone-400 hover:text-white hover:pl-2 transition-all duration-300 block"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 2: ACADEMY (MAPPED) */}
            <div className="space-y-4">
              <h3 className="font-aldrich text-brand-primary uppercase tracking-widest font-bold">
                Academy
              </h3>
              <ul className="space-y-3">
                {academyItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.url}
                      className="text-stone-400 hover:text-white hover:pl-2 transition-all duration-300 block"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-16 pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-stone-500 text-sm font-aldrich tracking-widest uppercase">
            ©  2026 Chambers For Sport™
          </span>
          <div className="flex gap-8 text-xs uppercase tracking-[0.2em] text-stone-600 font-bold">
            <Link
              href="/policies/privacy-policy"
              className="hover:text-brand-primary transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/policies/terms-and-conditions"
              className="hover:text-brand-primary transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>

      {/* POWER GRADIENT LINE */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-red-700 to-transparent opacity-50" />
    </footer>
  );
};
