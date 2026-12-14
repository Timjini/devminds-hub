import EnergeticButton from "@/app/components/common/energetic-button";
import TasterSchedule from "@/app/components/common/taster-schedule";

export default function CallToAction(){

    return(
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
    )
}