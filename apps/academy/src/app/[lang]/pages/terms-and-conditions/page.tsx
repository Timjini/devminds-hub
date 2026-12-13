
const conditions = [
  "An application for a place at DCPA will only be accepted if accompanied by payment of the relevant fees to DCPA.",
  "Parents/guardian's must pay the fees every month by standing order and at the start of every month.",
  "In the event and athlete joins DCPA in the middle of the month, a PAYG plan will be put in place until the start of the following month.",
  "The DCPA agreement is a monthly rolling contract; a parent/guardian must give one month's written notice before withdrawing.",
  "If an athlete has left DCPA and wants to rejoin within 3 months of the leaving month, they will have to pay a rejoining fee of £38.",
  "Academy fees cannot be refunded for missed classes due to holidays or sickness. Places are allocated and guaranteed.",
  "The Academy has two set operational breaks annually: the first week of September and the Christmas/New Year festive period.",
  "If the athlete can't attend their normal session, that session must be taken in the same week and can't be transferred.",
  "DCPA reserves the right to exclude students from lessons. Please see separate disciplinary and injury policies.",
  "DCPA athletes participate at their own risk and must inform staff of any existing injuries or medical conditions.",
  "DCPA athletes are obliged to take care of their own belongings. DCPA accepts no liability for lost or damaged items.",
  "The liability of DCPA and its staff is restricted to academy time only and then only to gross negligence or intent.",
  "Parents/guardian's give permission for DCPA to hold and process data under GDPR as per our privacy policy.",
  "Parents/guardian's give permission to take and use photographs/video of their child for group publicity purposes.",
  "Athletes under 16 must be collected by a responsible adult. Written consent is required for unaccompanied departure.",
];

const TermsAndConditions = () => {
  return (
    <section className="pt-32 pb-6 px-2 py-24 min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Header Section: High Contrast Light */}
        <div className="mb-16 border-l-8 border-brand-primary pl-8">
          <span className="font-aldrich text-brand-primary text-xs font-bold uppercase tracking-[0.5em] block mb-2">
            Governance & Ethics
          </span>
          <h1 className="font-aldrich text-4xl md:text-6xl font-black text-stone-900 uppercase tracking-tighter mb-6">
            Academy <span className="text-brand-primary">Protocols</span>
          </h1>
          <p className="text-stone-600 font-sans text-lg md:text-xl max-w-3xl leading-relaxed">
            These terms and conditions apply to each{" "}
            <span className="font-bold text-stone-900">DCPA athlete</span>
            and are strictly enforced to maintain elite training standards.
          </p>
        </div>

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
                <div className="flex-shrink-0 flex items-start pt-1">
                  <span className="font-aldrich text-brand-primary text-lg font-black tracking-tighter">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <p className="text-stone-700 group-hover:text-stone-950 transition-colors leading-relaxed font-medium text-sm md:text-base">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer: Industrial Warning Label style */}
        <div className="mt-16 bg-stone-900 p-10 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">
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