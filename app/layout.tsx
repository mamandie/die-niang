import { Analytics } from "@vercel/analytics/next";
import type { Viewport } from "next";
import { LanguageProvider } from "@/components/language-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { seoMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata = seoMetadata;

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: "#051710",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark bg-background" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/spartan-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.dataset.enhanced="true";try{var t=localStorage.getItem("theme")==="light"?"light":"dark";document.documentElement.classList.remove("light","dark");document.documentElement.classList.add(t)}catch(e){}` }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider><LanguageProvider>{children}</LanguageProvider></ThemeProvider>
        {process.env.NODE_ENV === "production" && process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
