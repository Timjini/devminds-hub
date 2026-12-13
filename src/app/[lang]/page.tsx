import { DictionaryProvider, LanguageProvider } from "@/app/contexts";
import { getDictionary } from "@/lib/dictionary";
import { Suspense } from "react";
import LandingPage from "./pages/landing-page";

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