import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import IconSprite from "@/components/IconSprite";
import SiteEffects from "@/components/SiteEffects";
import CampPopup from "@/components/camp/CampPopup";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

// Clash Display (Fontshare, ITF Free Font License, self-hosted): used only
// for the big scatter wordmark in the footer.
const clash = localFont({
  src: "../fonts/ClashDisplay-Bold.woff2",
  weight: "700",
  variable: "--font-clash",
  display: "swap",
  preload: false,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thesafyaacademy.com"),
  title: "The Safya Academy | Live Online Courses in Scratch Programming & Computer Basics",
  description:
    "The Safya Academy is an online educational institution offering practical, live interactive courses in Scratch Programming and Computer Basics (Typing, MS Office & Canva).",
  robots: { index: true, follow: true },
  icons: { icon: "/assets/favicon.png", apple: "/assets/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    siteName: "The Safya Academy",
    title: "The Safya Academy | Scratch Programming & Computer Basics",
    description: "Live online courses taught with patience and hands-on practice. Enroll in Scratch Programming or Computer Basics.",
    images: [{ url: "/assets/og-home.jpg", width: 1200, height: 630, alt: "The Safya Academy: live online classes in Scratch, Python and Roblox for ages 7 to 15" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1D5BF0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${bricolage.variable} ${jakarta.variable} ${clash.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js");' }} />
      </head>
      <body>
        <IconSprite />
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <SiteEffects />
        <CampPopup />
      </body>
    </html>
  );
}
