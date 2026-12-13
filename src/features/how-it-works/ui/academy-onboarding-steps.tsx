import EnergeticButton from "@/app/components/common/energetic-button";
import { steps } from "@/app/data/temp";

export default function AcademyOnboardingSteps() {

  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Section Header */}
        <span className="font-aldrich text-brand-primary font-bold tracking-[0.3em] uppercase text-2xl">
          How To Join
        </span>
        <p className="mt-6 text-2xl md:text-4xl font-light leading-snug italic">
          Start your journey to performing at your{" "}
          <span className="font-bold text-brand-primary">highest level</span> in 3
          simple steps.
        </p>

        {/* Divider */}
        <div className="mt-10 h-1 w-24 bg-brand-primary mx-auto"></div>

        {/* Steps Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center md:items-start text-center md:text-left"
            >
              <span className="font-aldrich text-4xl md:text-5xl font-bold text-brand-primary opacity-90">
                {step.number}
              </span>
              <h3 className="mt-4 text-xl font-bold uppercase tracking-wider">
                {step.title}
              </h3>
              <p className="mt-3 text-base font-light leading-relaxed text-gray-500 dark:text-ray-200">
                {step.description}
              </p>
              {step.url &&
              <div className="transform transition-transform hover:scale-105 active:scale-95 mt-8">
                  <EnergeticButton url={step.url} title={"Book A Taster!"} />
                </div>
              }
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}