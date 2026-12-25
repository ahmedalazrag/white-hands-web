import type { Metadata } from "next";
import {
  Almarai,
  Amiri,
  Newsreader,
  Plus_Jakarta_Sans,
  Readex_Pro,
} from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/context/LocaleContext";
import { ToastProvider } from "@/context/ToastContext";
import { SiteShell } from "@/components/layout/SiteShell";

const readexPro = Readex_Pro({
  subsets: ["arabic", "latin"],
  weight: ["600", "700"],
  variable: "--font-readex",
  display: "swap",
});

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-almarai",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-amiri",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://whitehands-sd.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "جمعية أيادي بيضاء الخيرية | White Hands Charity Association",
    template: "%s | جمعية أيادي بيضاء الخيرية",
  },
  description:
    "الموقع المؤسسي الرسمي لجمعية أيادي بيضاء الخيرية في ولاية القضارف بالسودان — عمل إنساني وتنموي ميداني منذ عام 2018 في الإغاثة والأمن الغذائي، التوعية الصحية، التعليم، والتمكين الاقتصادي.",
  openGraph: {
    type: "website",
    locale: "ar_SD",
    alternateLocale: ["en_US"],
    siteName: "جمعية أيادي بيضاء الخيرية — White Hands Charity Association",
    title: "جمعية أيادي بيضاء الخيرية | ولاية القضارف، السودان",
    description:
      "منظمة طوعية وطنية مسجلة رسمياً لدى مفوضية العون الإنساني بولاية القضارف — أكثر من 35,000 مستفيد و14 مشروعاً ميدانياً موثقاً منذ 2018.",
    images: [
      {
        url: "/media/hero.jpg",
        width: 800,
        height: 1200,
        alt: "جمعية أيادي بيضاء الخيرية — ولاية القضارف",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "جمعية أيادي بيضاء الخيرية | White Hands Charity Association",
    description:
      "عمل إنساني وتنموي ميداني في ولاية القضارف بالسودان منذ 2018.",
    images: ["/media/hero.jpg"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${readexPro.variable} ${almarai.variable} ${plusJakartaSans.variable} ${amiri.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-[#0f172a] antialiased">
        <LocaleProvider>
          <ToastProvider>
            <SiteShell>{children}</SiteShell>
          </ToastProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
