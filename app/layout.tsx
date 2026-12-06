import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/components/language-provider";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIÉ NIANG — Développeuse Full Stack Web/Mobile",
  description:
    "Portfolio de Dié NIANG, développeuse Full Stack spécialisée dans les applications web et mobiles.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=dn-white", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon.svg?v=dn-white", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png?v=dn-white", sizes: "180x180", type: "image/png" },
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#111111" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="light bg-background" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider><LanguageProvider>{children}</LanguageProvider></ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
