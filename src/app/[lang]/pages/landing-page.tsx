"use client";
import ActionCard from "@/app/components/common/action-card";
import EnergeticButton from "@/app/components/common/energetic-button";
import HeroSection from "@/app/components/common/hero-section";
import PricingSection from "@/app/components/common/pricing-section";
import TasterSchedule from "@/app/components/common/taster-schedule";
import { coachesInfo } from "@/app/data/temp";
import AcademyOnboardingSteps from "@/features/how-it-works/ui/academy-onboarding-steps";
import { FAQ } from "@/features/how-it-works/ui/faq";
import { Gallery } from "@/widgets/vertical-showcase/gallery";
import Link from "next/link";

export default async function LandingPage() {
  // const currentYear = new Date().getFullYear();

  // Coach cards
  const cardItems = coachesInfo.map((card) => {
    return (
      <ActionCard
        key={card.id}
        id={card.id}
        title={card.title}
        description={card.description}
        url={card.url}
        img={card.img}
        tag={card.tag}
      />
    );
  });

  return (
    <main className=" min-h-screen">
      <HeroSection />
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6  text-center">
          <span className="font-aldrich text-brand-primary font-bold tracking-[0.3em] uppercase text-sm">
            The Mission
          </span>
          <p className="mt-6 text-2xl md:text-4xl font-light leading-snug italic">
            &quot;Passing <span className="font-bold text-brand-primary">wisdom</span>{" "}
            onto the next generation of sports stars. We deliver the
            fundamentals to perform at your{" "}
            <span className="font-bold">highest level.</span>&ldquo;
          </p>
          <div className="mt-10 h-1 w-24 bg-brand-primary mx-auto"></div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 font-aldrich text-[8rem] md:text-[20rem] text-stone-900 leading-none font-black select-none pointer-events-none opacity-10">
              2026
            </div>
            <div className="relative z-10">
              <h2 className="font-aldrich text-5xl md:text-6xl font-black uppercase mb-8 leading-none">
                <span className="dark:text-white">Taster</span> <br />
                <span className="text-brand-primary">Sessions</span>
              </h2>
              <p className="dark:text-stone-400 text-lg md:text-xl leading-relaxed mb-10 max-w-md">
                Experience the impact. Held every third week of the month, these
                sessions provide a glimpse into world-class technical skills.
              </p>
              <div className="w-fit transform transition-transform hover:scale-105">
                <EnergeticButton url={'/bookings/taster-sessions/1'} title={"Secure It"} />
              </div>
            </div>
          </div>

          {/* Placeholder for session dates or extra visual */}
          <TasterSchedule />
        </div>
      </section>


      <Gallery />

      <AcademyOnboardingSteps />
      <div className="h-1 bg-lime-400 w-full"></div>

      <PricingSection />

      <div className="h-1 bg-lime-400 w-full"></div>

      {/* LEGAL & EXPECTATIONS - GRID CARDS */}
      <section className=" py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <LegalCard
              href="/en/pages/terms-and-conditions"
              title="DCPA Terms & Conditions"
              desc="Understand the policies and agreements for all participants."
              icon={<TermsIcon />}
            />
            <LegalCard
              href="/en/pages/discipline-and-injury"
              title="DCPA Expectations"
              desc="Learn about discipline, safety, and injury prevention."
              icon={<ExpectationIcon />}
            />
            <LegalCard
              href="/en/pages/our-values"
              title="DCPA Values"
              desc="These commitments help us train safely..."
              icon={<ValuesIcon />}
            />
          </div>
        </div>
      </section>

      <div className="flex flex-col justify-center">
        <h3 className="text-center font-aldrich text-4xl md:text-7xl font-black text-stone-800 dark:text-white mb-6 uppercase tracking-tighter"> OUR COACHES </h3>
        <hr className=""/>
      </div>

      <div className="max-w-7xl mx-auto items-center py-24 grid grid-cols-1 md:grid-cols-3 justify-center gap-8 px-4">
        {cardItems}
      </div>

      <FAQ />
    </main>
  );
}

// Sub-components to keep clean
const LegalCard = ({
  href,
  title,
  desc,
  icon,
}: {
  href: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}) => (
  <Link
    href={href}
    target="_blank"
    className="group relative p-10 dark:bg-stone-950 border dark:border-stone-800 rounded-3xl overflow-hidden transition-all hover:border-brand-primary"
  >
    <div className="absolute right-0 bottom-0 opacity-[0.03] group-hover:opacity-10 transition-opacity">
      {icon}
    </div>
    <div className="relative z-10">
      <div className="mb-6 text-brand-primary group-hover:scale-110 transition-transform duration-500 w-fit">
        {icon}
      </div>
      <h3 className="font-aldrich text-2xl dark:text-white mb-3 uppercase tracking-tighter">
        {title}
      </h3>
      <p className="dark:text-stone-500 dark:group-hover:text-stone-300 transition-colors">
        {desc}
      </p>
    </div>
  </Link>
);

const TermsIcon = () => (
  <svg
    className="w-12 h-12"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />
  </svg>
);

const ExpectationIcon = () => (
  <svg
    className="w-12 h-12"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />
  </svg>
);

const ValuesIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    className="w-12 h-12"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
    />
  </svg>
);