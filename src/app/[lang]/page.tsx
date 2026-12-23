import { DictionaryProvider, LanguageProvider } from "@/app/contexts";
import { getDictionary } from "@/lib/dictionary";
import { Suspense } from "react";
import LandingPage from "./pages/landing-page";
import { Metadata } from "next";
import { SEO_GENERAL_DATA } from "../data/seo-data";

export const metadata: Metadata = {
  title: "Sprint Academy London | Elite Track & Sports Performance Coaching",
  description: "Join London's premier sprint academy. Train with world-class athletics coaches, access professional technical taster sessions, and elevate your speed fundamentals.",
  keywords: [
    "sprint academy london",
    "athletics coaching london",
    "track and field training uk",
    "speed and agility coach",
    "sports performance academy london",
    "DCPA taster sessions",
    "running technique clinic"
  ],
  alternates: {
    canonical: SEO_GENERAL_DATA.dcpa.canonical,
  },
  openGraph: {
    title: "Sprint Academy London | Elite Sports Coaching",
    description: "Unlock elite track fundamentals. Register for our monthly London taster sessions and train with world-class technical coaches.",
    url: SEO_GENERAL_DATA.dcpa.url,
    siteName: "DCPA Sprint Academy",
    images: [
      {
        url: SEO_GENERAL_DATA.dcpa.cover,
        width: 1200,
        height: 630,
        alt: "Athletes training at Sprint Academy London",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sprint Academy London | Elite Track Coaching",
    description: "Unlock elite speed fundamentals. Join our monthly taster sessions in London.",
    images: [`${SEO_GENERAL_DATA.dcpa.twitter_image_cover}`],
  },
};

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

async function LocalizedLanding({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const resolvedLang = lang || "en";
  const dict = await getDictionary(resolvedLang);

  return (
    <LanguageProvider value={resolvedLang}>
      <DictionaryProvider dictionary={dict}>
        <LandingPage />
      </DictionaryProvider>
    </LanguageProvider>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <LocalizedLanding params={params} />
    </Suspense>
  );
}
