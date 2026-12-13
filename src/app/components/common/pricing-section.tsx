import { useAppStore } from "@/app/store/userStore";
import { useGetTrainingPackages } from "@/entites/training-package";
import { TrainingPackageData } from "@/entites/training-package/types";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import React from "react";

interface Package {
    id: number;
    name: string;
    description: string;
    formatted_price: number;
}

interface PricingCardProps {
    pkg: Package;
    index: number;
}

const items = [
    "Running technique",
    "Sprint & speed endurance",
    "Core stability & mobility",
    "Strength & conditioning",
    "Cardiovascular fitness",
    "Flexibility & agility",
    "Mental & physical discipline",
];

const trainingSessions = {
    "Tuesdays & Thursdays": [
        "Development: 5:30 – 6:30pm",
        "Intermediate: 5:30 – 7:00pm",
        "Advanced: 6:00 – 8:00pm",
    ],
    Saturdays: [
        "Development: 11:30am – 12:30pm",
        "Intermediate: 11:30am – 1:00pm",
        "Advanced: 10:00am – 12:00pm",
    ],
};

const commitments = [
    "Regular progress updates via portal",
    "Video tutorials for DCPA portal",
    "Competition announcements",
    "Guidance for registration",
    "Tailored warm-up routines",
    "In-person coaching at meets",
];

// --- Skeleton Component ---
const PricingSkeleton = () => (
    <div className="relative bg-stone-900/40 border border-stone-800 rounded-[2rem] p-10 animate-pulse overflow-hidden">
        <div className="absolute top-4 right-6 w-12 h-12 bg-stone-800/50 rounded-lg" />
        <div className="h-3 w-24 bg-red-900/20 rounded mb-6" />
        <div className="mb-8">
            <div className="flex items-baseline gap-2">
                <div className="h-12 w-32 bg-stone-800 rounded" />
            </div>
            <div className="space-y-2 mt-6">
                <div className="h-3 w-full bg-stone-800 rounded" />
                <div className="h-3 w-4/5 bg-stone-800 rounded" />
            </div>
        </div>
        <div className="w-full h-14 bg-stone-800 rounded-xl" />
    </div>
);

const PricingSection: React.FC = () => {

    const { trainingPackages, setTrainingPackages } = useAppStore();

    const { isPending, error, data } = useGetTrainingPackages({
        enabled: trainingPackages.length === 0,
    });


    const displayData = trainingPackages.length > 0 ? trainingPackages : (data?.data || []);
    const isLoading = isPending && trainingPackages.length === 0;

    return (
        <section className=" py-24 px-6 min-h-screen selection:bg-brand-primary ">
            {/* Header Area */}
            <div className="max-w-5xl mx-auto text-center mb-20 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 opacity-[0.03] font-aldrich text-[15vw] leading-none font-black select-none pointer-events-none uppercase">
                    PRICING
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10"
                >
                    <h2 className="font-aldrich text-4xl md:text-7xl font-black text-stone-800 dark:text-white mb-6 uppercase tracking-tighter">
                        MONTHLY <span className="text-brand-primary italic">TRAINING FEES</span>
                    </h2>
                    <p className="dark:text-stone-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
                        Aimed at <span className="dark:text-white font-bold">9 to 21-year-olds</span>, split into development, intermediate and advanced elite groups.
                    </p>
                </motion.div>
            </div>

            {/* Main Pricing Grid */}
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <React.Fragment key="loading">
                        {[1, 2, 3].map((i) => <PricingSkeleton key={i} />)}
                    </React.Fragment>
                ) : error && trainingPackages.length === 0  ? (
                        <motion.div
                            key="error"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="col-span-full py-12 border border-red-900/20 bg-red-950/5 rounded-[2rem] text-center"
                        >
                            <p className="font-aldrich text-brand-primary uppercase tracking-widest text-sm">
                                Failed to load packages. Please try again later.
                            </p>
                        </motion.div>
                    ) : (
                        displayData.map((pkg: TrainingPackageData, index: number) => (
                            <PricingCard key={pkg.id} pkg={pkg} index={index} />
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* Secondary Information Grid */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
            >
                {/* Sessions Card */}
                <div className="dark:bg-stone-900/40 border dark:border-stone-800 p-10 rounded-[2.5rem] group hover:border-stone-400 dark:hover:border-stone-700 transition-colors">
                    <h3 className="font-aldrich text-xl font-black dark:text-white mb-8 uppercase tracking-tighter flex items-center gap-3">
                        <span className="w-1.5 h-6 bg-brand-primary inline-block"></span> Sessions
                    </h3>
                    {Object.entries(trainingSessions).map(([day, times]) => (
                        <div key={day} className="mb-8 last:mb-0">
                            <h4 className="font-aldrich text-brand-primary text-xs uppercase tracking-[0.2em] mb-4 font-bold">{day}</h4>
                            <ul className="space-y-3">
                                {times.map((session, i) => (
                                    <li key={i} className="flex items-center gap-3 dark:text-stone-300 text-sm font-light">
                                        <span className="w-1 h-1 dark:bg-stone-600 rounded-full"></span> {session}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Development Card */}
                <div className="dark:bg-stone-900/40 border dark:border-stone-800 p-10 rounded-[2.5rem] group hover:border-stone-400 dark:hover:border-stone-700 transition-colors">
                    <h3 className="font-aldrich text-xl font-black dark:text-white mb-8 uppercase tracking-tighter flex items-center gap-3">
                    <span className="w-1.5 h-6 bg-brand-primary inline-block"></span> Development
                    </h3>
                    <ul className="space-y-4">
                        {items.map((item, i) => (
                            <li key={i} className="flex items-start dark:text-stone-300 text-sm group-hover:text-gray-800  dark:group-hover:text-white transition-colors font-light">
                                <CheckIcon className="text-brand-primary mt-0.5" /> {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Commitment Card */}
                <div className="dark:bg-stone-900/40 border dark:border-stone-800 p-10 rounded-[2.5rem] group hover:border-stone-400 dark:hover:border-stone-700 transition-colors">
                    <h3 className="font-aldrich text-xl font-black dark:text-white mb-8 uppercase tracking-tighter flex items-center gap-3">
                    <span className="w-1.5 h-6 bg-brand-primary inline-block"></span> Commitment
                    </h3>
                    <ul className="space-y-4">
                        {commitments.map((item, i) => (
                            <li key={i} className="flex items-start dark:text-stone-300 text-sm group-hover:text-gray-800  dark:group-hover:text-white transition-colors font-light">
                                <ShieldCheckIcon className="text-brand-primary mt-0.5" /> {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </motion.div>
        </section>
    );
};

// --- Icon Sub-components ---
const CheckIcon = ({ className }: { className?: string }) => (
    <svg className={`w-4 h-4 mr-3 shrink-0 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
    </svg>
);

const ShieldCheckIcon = ({ className }: { className?: string }) => (
    <svg className={`w-4 h-4 mr-3 shrink-0 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const PricingCard = ({ pkg, index }: PricingCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative dark:bg-stone-900 border dark:border-stone-800 rounded-[2rem] p-10 transition-all duration-500 hover:border-brand-primary hover:shadow-[0_20px_50px_rgba(185,28,28,0.15)] overflow-hidden"
        >
            <div className="absolute top-4 right-6 font-aldrich text-6xl text-stone-800 font-black select-none opacity-20 group-hover:text-red-900/30 transition-colors">
                0{pkg.id}
            </div>

            <h5 className="font-aldrich text-brand-primary font-bold uppercase tracking-[0.2em] text-xs mb-6">
                Monthly Plan
            </h5>

            <div className="mb-8">
                <div className="flex items-baseline">
                    <span className="font-aldrich text-2xl font-bold">£</span>
                    <span className="font-aldrich text-7xl font-black tracking-tighter">
                        {pkg.formatted_price}
                    </span>
                    <span className="text-stone-500 font-aldrich text-sm ml-2 uppercase tracking-widest">
                        /mo
                    </span>
                </div>
                <p className="text-stone-400 text-sm mt-4 font-light leading-relaxed">
                    {pkg.description}
                </p>
            </div>

            <Link
                href={`/bookings/taster-sessions/${pkg.id}`}
                className="block text-center w-full bg-white group-hover:bg-brand-primary text-black group-hover:text-white font-aldrich font-black uppercase tracking-widest py-4 rounded-xl transition-all duration-300 transform active:scale-95"
            >
                Book a Taster
            </Link>
        </motion.div>
    );
};

export default PricingSection;