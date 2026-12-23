import type { Metadata } from "next";
import PageHeader from "@/app/components/common/page-header";
import { TasterSessionClient } from "./taster-session-client";

export const metadata: Metadata = {
  title: "Taster Sessions | Dwain Chambers Performance Academy",
  description: "Secure your spot in our upcoming taster sessions to join the academy and complete an athlete performance check.",
  alternates: {
    canonical: "/pages/taster-sessions",
  },
  openGraph: {
    title: "Taster Sessions | Dwain Chambers Performance Academy",
    description: "Secure your spot in our upcoming taster sessions to join the academy and complete an athlete performance check.",
    type: "website",
    url: "/pages/taster-sessions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taster Sessions | Dwain Chambers Performance Academy",
    description: "Secure your spot in our upcoming taster sessions to join the academy and complete an athlete performance check.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Taster Sessions",
  description: "Secure your spot in our upcoming taster sessions.",
};

export default function Page() {
  const trainingPackageId = 1;

  return (
    <main className="min-h-screen pt-32 pb-6 px-2">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="max-w-5xl mx-auto mt-8">
        <div className="mx-auto max-w-4xl">
          <PageHeader
            badge="Bookings"
            title="Taster Sessions"
            description="Secure your spot in our upcoming taster sessions."
          />

          <TasterSessionClient trainingPackageId={trainingPackageId} />
        </div>
      </section>
    </main>
  );
}
