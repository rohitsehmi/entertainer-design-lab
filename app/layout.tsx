import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist_Mono, Inter_Tight, Noto_Sans, Noto_Sans_Arabic } from "next/font/google";
import { LabProvider } from "@/lib/theme/lab-context";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const themeScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("lab-theme");var d=localStorage.getItem("lab-density");var l=localStorage.getItem("lab-locale");r.dataset.theme=t==="dark"?"dark":"light";if(d==="compact"||d==="comfortable")r.dataset.density=d;if(l==="ar"){r.lang="ar";r.dir="rtl";}else{r.lang="en";r.dir="ltr";}}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: "marquee.",
    template: "%s · marquee.",
  },
  description:
    "Marquee is an independent design system concept for The ENTERTAINER, by Rohit Sehmi / Deesyn. Designed for experiences worth repeating. Not an official product.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${interTight.variable} ${notoSans.variable} ${geistMono.variable} ${notoArabic.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <LabProvider>{children}</LabProvider>
      </body>
    </html>
  );
}
