import PageHeader from "@/app/components/common/page-header";
import { conditions } from "@/app/data/temp";


const TermsAndConditions = () => {
  return (
    <section className="min-h-screen pt-32 pb-6 px-2">
      <div className="max-w-5xl mx-auto mt-8">
        {/* Header Section: High Contrast Light */}
        <PageHeader
          badge="Governance & Ethics"
          title="Academy Protocols"
          description="These terms and conditions apply to each DCPA athlete and are strictly enforced to maintain elite training standards.
        "
        />
        {/* Conditions List */}
        <div className="relative">
          {/* Subtle Light Watermark */}
          <div className="absolute top-0 right-0 opacity-[0.05] font-aldrich text-[18vw] font-black text-stone-400 leading-none select-none pointer-events-none">
            REGULATE
          </div>

          <div className="grid grid-cols-1 gap-3 relative z-10">
            {conditions.map((item, index) => (
              <div
                key={index}
                className="group flex gap-6  border border-stone-200 p-6 md:p-8 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-red-900/5 hover:border-red-200"
              >
                {/* Tactical Red Numbering */}
                <div className="shrink-0 flex items-start pt-1">
                  <span className="font-aldrich text-brand-primary text-lg font-black tracking-tighter">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="grow">
                  <p className="transition-colors leading-relaxed font-medium text-sm md:text-base">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer: Industrial Warning Label style */}
        <div className="hidden mt-16 bg-stone-900 p-10 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="max-w-md">
            <h3 className="font-aldrich text-white text-lg font-bold uppercase mb-2">
              Policy Confirmation
            </h3>
            <p className="text-stone-400 text-xs uppercase tracking-widest leading-relaxed">
              Changes to these terms require written consent from the DCPA
              administration office.
            </p>
          </div>
          <button className="bg-brand-primary text-white font-aldrich font-black uppercase tracking-widest px-8 py-4 text-sm hover:bg-red-800 transition-all skew-x-[-10deg]">
            Download PDF
          </button>
        </div>
      </div>
    </section>
  );
};

export default TermsAndConditions;
