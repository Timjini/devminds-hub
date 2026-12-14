import {
    Mail,
    MapPin
} from "lucide-react";

export default function InfoCard() {


    return (
            <div className="space-y-12">
                <div className="relative group">
                    <div className="absolute -top-10 -left-10 opacity-[0.03] text-[12rem] font-black text-stone-900 pointer-events-none select-none hidden md:block uppercase">
                        MAIL
                    </div>

                    <div className="relative z-10 space-y-10">
                        <div className="flex items-start gap-6">
                            <div className="bg-brand-secondary p-4 rounded-xl shadow-lg">
                                <Mail className="text-red-700 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">
                                    Email Us
                                </h4>
                                <a
                                    href="mailto:info@dcpa.club"
                                    className="text-lg md:text-lg font-black dark:text-stone-50 hover:text-red-700 transition-colors"
                                >
                                    info@dcpa.club
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-6">
                            <div className="bg-brand-secondary p-4 rounded-xl shadow-lg">
                                <MapPin className="text-red-700 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">
                                    Training Hub
                                </h4>
                                <p className="text-lg font-bold dark:text-stone-50 leading-tight">
                                    Lee Valley Athletics Centre <br />
                                    <span className="text-stone-500 font-medium italic">
                                        London, UK
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    )
}