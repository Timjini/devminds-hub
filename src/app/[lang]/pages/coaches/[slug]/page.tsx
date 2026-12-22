"use client";
import PageHeader from "@/app/components/common/page-header";
import { tmpCoaches } from "@/app/data/temp";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const baseUrl = "https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/coaches/";
const getCoachData = (slug: string) => {
  const coaches = tmpCoaches;
  return coaches.find((c) => c.url === slug);
};

function CoachProfileContent() {
  const params = useParams();
  const slug = params.slug as string;
  const coach = getCoachData(slug.toLowerCase());

  if (!coach) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-stone-400 uppercase tracking-widest">
          Coach Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-6 px-2">
      <div className="max-w-5xl mx-auto mt-8">
        <PageHeader
          badge="DCPA Elite Coach"
          title={coach.full_name}
          description="Dedicated to developing technique and maximizing performance."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div
              className="prose prose-lg prose-stone max-w-none text-stone-600 dark:text-stone-200 font-light leading-relaxed
                         first-letter:text-5xl first-letter:font-black first-letter:text-brand-primary first-letter:mr-3 first-letter:float-left"
              dangerouslySetInnerHTML={{ __html: coach.description }}
            />

            <div className="mt-10 p-6 border-l-4 border-brand-secondary bg-stone-100">
              <p className="text-stone-900 tracking-tight">
                Specialism: {coach.specialism}
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative group perspective-1000">
              <div className="relative transform transition-all duration-500 group-hover:rotate-y-6 shadow-2xl overflow-hidden rounded-sm">
                <Image
                  width={500}
                  height={500}
                  src={`${baseUrl}${coach.image}`}
                  alt={coach.full_name}
                  className="w-full h-150 object-cover transition-all duration-700"
                />

                <div className="absolute bottom-0 left-0 w-full bg-brand-primary p-6">
                  <span className="block text-white text-3xl font-black uppercase tracking-tighter ">
                    {coach.full_name}
                  </span>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-stone-200 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function CoachProfilePage() {
  return (
    <Suspense fallback={<div className="p-8">Loading coach profile...</div>}>
      <CoachProfileContent />
    </Suspense>
  );
}
