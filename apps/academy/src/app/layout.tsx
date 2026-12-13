import { Toaster } from "@/components/ui/toast";
import { getDictionary } from "@/lib/dictionary";
import { cn } from "@/lib/utils";
import Footer from "@/widgets/footer";
import Navbar from "@/widgets/navbar";
import { GoogleTagManager } from "@next/third-parties/google";
import { Geist } from "next/font/google";
import { cookies } from "next/headers";
import { DictionaryProvider, LanguageProvider } from "./contexts";
import "./globals.css";
import QueryProvider from "./query-provider";
import { ThemeProvider } from "./theme-provider";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{
    lang?: string;
  }>;
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const resolvedParams = await params;
  const cookieStore = await cookies();
  const langCookie = cookieStore.get("lang")?.value;

  const language = resolvedParams?.lang || langCookie || "en";
  const dict = await getDictionary(language);
  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={language || "en"}
      className={cn("font-sans", geist.variable, "dark")}
      dir={dir}
      data-theme="dark"
    >
      <body className="main-theme adaptive">
        <GoogleTagManager gtmId={`${process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER}`} />
        <LanguageProvider value={language}>
          <DictionaryProvider dictionary={dict}>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
              >
                  <Navbar />
                  <QueryProvider>{children}</QueryProvider>
                  <Toaster />
                  <Footer />
            </ThemeProvider>
          </DictionaryProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
