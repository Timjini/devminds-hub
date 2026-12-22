"use client";

import PageHeader from "@/app/components/common/page-header";
import { TasterSessionForm } from "@/features/taster-session/ui/TasterSessionForm";

export default function Page() {
//   const params = useParams<{ id: string; item: string }>();
  const trainingPackageId =  1;

  return (
    <main className="min-h-screen pt-32 pb-6 px-2">
      <section className="max-w-5xl mx-auto mt-8">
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
