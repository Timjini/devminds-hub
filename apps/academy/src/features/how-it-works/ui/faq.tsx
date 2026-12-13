import { FAQ_DATA } from '@/app/data/temp';
import React, { useState } from 'react';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('1');

  return (
    <div className="mb-8 relative max-w-7xl mx-auto  rounded-2xl overflow-hidden border border-brand-primary/40 shadow-2xl dark:bg-stone-950  p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold ">Frequently Asked Questions</h2>
        <p className="text-sm text-stone-500 dark:text-stone-200 mt-1">Got questions? We have answers.</p>
      </div>

      <div className="divide-y divide-stone-800 border-t border-b border-stone-800">
        {FAQ_DATA.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="py-4">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full flex justify-between items-center text-left text-base sm:text-lg font-medium  focus:outline-none transition-colors"
              >
                <span>{item.question}</span>


                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6 ml-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-primary' : 'text-stone-600'}`}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>


              </button>
              {isOpen && (
                <div className="mt-3 text-stone-600 dark:text-stone-200 text-sm font-normal sm:text-md leading-relaxed pr-6">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};