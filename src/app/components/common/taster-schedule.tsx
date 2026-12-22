"use client";

import { eventDates } from "@/app/data/temp";
import { useEffect, useState } from "react";

const formatFullDate = (date: Date | undefined) => {
  if (!date) return "TBA";
  return date
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .toUpperCase();
};

const formatShortDate = (dateStr: string) => {
  return new Date(dateStr)
    .toLocaleDateString("en-GB", {
      month: "short",
      day: "2-digit",
    })
    .toUpperCase();
};

const TasterSchedule = () => {
  const [now, setNow] = useState<Date | null>(null);

  // useEffect(() => {
  //   setNow(new Date());
  // }, []);

  const upcomingDate = now
    ? eventDates.map((d) => new Date(d)).find((d) => d > now)
    : undefined;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      <div className="bg-brand-primary p-8 rounded-[2rem] flex flex-col items-center justify-center text-center shadow-xl transform hover:scale-[1.02] transition-transform">
        <span className="font-aldrich text-white/60 text-sm uppercase tracking-[0.3em] mb-4">
          Upcoming Session
        </span>
        <span className="font-aldrich text-3xl md:text-4xl lg:text-5xl font-black text-white leading-none">
          {now ? formatFullDate(upcomingDate) : "LOADING..."}
        </span>
        <div className="mt-6 px-4 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-full animate-pulse">
          Live Booking Open
        </div>
      </div>

      <div className="bg-stone-50 dark:bg-stone-900 text-dark p-8 rounded-[2rem] border border-stone-200 dark:border-stone-800 flex flex-col h-75">
        <h3 className="font-aldrich text-brand-primary text-sm uppercase tracking-widest mb-4">
          Full Schedule
        </h3>
        <div className="overflow-y-auto pr-2 custom-scrollbar space-y-3 text-white">
          {eventDates.map((dateStr, idx) => {
            const isPast = now ? new Date(dateStr) < now : false;
            return (
              <div
                key={idx}
                className={`flex justify-between items-center py-2 border-b border-stone-800 ${
                  isPast ? "opacity-20 grayscale" : "opacity-100"
                }`}
              >
                <span className="font-aldrich text-sm text-stone-900 dark:text-gray-50">
                  {formatShortDate(dateStr)}
                </span>
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">
                  {!now ? "UPCOMING" : isPast ? "Completed" : "Available"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TasterSchedule;
