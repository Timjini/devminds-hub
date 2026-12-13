import { Activity, AlertTriangle, Shirt } from "lucide-react";

const DisciplineInjury = () => {
  return (
    <section className="py-24 px-6 min-h-screen font-sans pt-32 pb-6 px-2">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 border-l-8 border-brand-primary pl-8">
          <span className="font-aldrich text-brand-primary text-xs font-bold uppercase tracking-[0.5em] block mb-2">
            Standard Operating Procedures
          </span>
          <h1 className="font-aldrich text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            Discipline <span className="text-brand-primary">&</span> Injury
          </h1>
          <p className="text-lg md:text-xl max-w-3xl leading-relaxed">
            Maintaining a high-performance environment requires{" "}
            <span className="font-bold">
              mutual respect, discipline, and physical readiness.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 relative z-10">
          <div className=" border border-stone-200 p-8 rounded-2xl shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-stone-900 p-3 rounded-lg">
                <Shirt className="text-white w-6 h-6" />
              </div>
              <h3 className="font-aldrich text-2xl font-black uppercase tracking-tight">
                Academy Kit Requirements
              </h3>
            </div>
            <p className=" leading-relaxed mb-4">
              All members are required to purchase a{" "}
              <span className="font-bold  underline decoration-red-700">
                DCPA T-shirt
              </span>{" "}
              and a{" "}
              <span className="font-bold  underline decoration-red-700">
                DCSC competition vest
              </span>
              .
            </p>
            <div className="bg-stone-50 p-4 rounded-xl border-l-4 border-stone-300">
              <p className="text-sm italic text-stone-900">
                Our starter packages include DCSC registration to England
                Athletics for the first year; thereafter, renewals are the
                athlete’s responsibility.
              </p>
            </div>
          </div>

          <div className=" border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-brand-primary p-3 rounded-lg">
                  <AlertTriangle className="text-white w-6 h-6" />
                </div>
                <h3 className="font-aldrich text-2xl font-black  uppercase tracking-tight">
                  Behavioral Standards
                </h3>
              </div>
              <p className=" leading-relaxed mb-8">
                Disruptive behavior affects the progression of every athlete. To
                ensure a professional environment, DCPA operates a strict{" "}
                <span className="font-bold">3-strike procedure</span>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  { strike: "01", time: "5 MINS OUT", desc: "Initial Warning" },
                  { strike: "02", time: "10 MINS OUT", desc: "Second Warning" },
                  {
                    strike: "03",
                    time: "SIT OUT",
                    desc: "Full Session Suspension",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="border-2 border-stone-100 p-6 rounded-2xl text-center group hover:border-brand-primary transition-all"
                  >
                    <span className="font-aldrich text-brand-primary text-xs font-bold tracking-[0.3em]">
                      STRIKE {item.strike}
                    </span>
                    <h4 className="font-aldrich text-2xl font-black  my-2">
                      {item.time}
                    </h4>
                    <p className="text-stone-400 text-xs uppercase font-bold">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-stone-500 text-sm leading-relaxed bg-stone-50 p-6 rounded-xl border border-stone-100">
                Strikes are recorded misconduct warnings. Upon a 3rd strike, the
                session ends and behavior will be discussed with parents/carers.
                Continued disruption results in{" "}
                <span className="text-brand-primary font-bold uppercase">
                  DCPA Suspension
                </span>
                .
              </p>
            </div>
          </div>

          <div className="bg-stone-900 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full -mr-20 -mt-20 blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <Activity className="text-brand-primary w-8 h-8" />
                <h3 className="font-aldrich text-3xl font-black uppercase tracking-tighter italic">
                  Injury <span className="text-brand-primary">Management</span>
                </h3>
              </div>

              <div className="space-y-6 text-stone-300">
                <p className="leading-relaxed">
                  Coaches provide short-term drill modifications for minor
                  injuries. However, if an athlete attends{" "}
                  <span className="text-white font-bold underline decoration-red-700 underline-offset-4">
                    three sessions
                  </span>{" "}
                  with recurring injuries, a formal specialist referral and
                  medical clearance will be required to return to DCPA.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-stone-800">
                  <div>
                    <h4 className="font-aldrich text-brand-primary text-xs font-bold uppercase tracking-widest mb-3">
                      Fatigue Warning
                    </h4>
                    <p className="text-sm text-stone-400 font-light">
                      If an athlete is fatigued from prior school activities,
                      please consider an alternative training day. Performance
                      requires recovery.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-aldrich text-brand-primary text-xs font-bold uppercase tracking-widest mb-3">
                      Physical Integrity
                    </h4>
                    <p className="text-sm text-stone-400 font-light">
                      Our priority is the athlete&apos;s long-term health. We share
                      the same expectation: progress through readiness.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisciplineInjury;