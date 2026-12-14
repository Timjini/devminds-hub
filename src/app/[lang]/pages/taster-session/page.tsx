"use client";

import PageHeader from "@/app/components/common/page-header";
import { TasterSessionForm } from "@/features/taster-session/ui/TasterSessionForm";

export default function Page() {
//   const params = useParams<{ id: string; item: string }>();
  const trainingPackageId =  1;

  return (
    <main className="min-h-screen text-black dark:text-white">
      <section className="min-h-screen px-4 pb-12 pt-32">
        <div className="mx-auto max-w-4xl">
          <PageHeader
            badge="Bookings"
            title="Taster Sessions"
            description="Secure your spot in our upcoming taster sessions."
          />

          <TasterSessionForm trainingPackageId={trainingPackageId} />
        </div>
      </section>
    </main>
  );
}