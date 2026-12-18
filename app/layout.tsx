import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["600"], variable: "--font-outfit", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://scrap-buzz.com"),
  title: "Scrap-Buzz | Websites, CRM, apps and AI for new businesses",
  description:
    "Scrap-Buzz builds what a new business needs: websites, CRM systems, company apps, AI chat bots and social marketing, from one team.",
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: { images: ["/og-image.png"], siteName: "Scrap-Buzz" },
};

export const viewport: Viewport = { themeColor: "#08121B", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
