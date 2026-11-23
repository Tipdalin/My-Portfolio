import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_KR, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/providers/providers";
import { AmbientBackground } from "@/components/animations/ambient-background";
import { CursorTrail } from "@/components/animations/cursor-trail";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s · Tip Dalin",
  },
  description:
    "Portfolio of Tip Dalin, a junior DevOps engineer focused on full-stack development, frontend craft, and automated delivery pipelines.",
  keywords: ["Tip Dalin", "DevOps", "Full-Stack Developer", "Portfolio", "Next.js", "Kubernetes"],
  openGraph: {
    title: siteName,
    description:
      "Junior DevOps engineer building full-stack products and automated delivery pipelines.",
    url: siteUrl,
    siteName: "Tip Dalin Portfolio",
    type: "website",
    locale: "en_US",
    alternateLocale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description:
      "Junior DevOps engineer building full-stack products and automated delivery pipelines.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Applies the stored theme before first paint to avoid a flash of the wrong
 * theme. Dark is the default; only an explicit "light" preference overrides it.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;var l=localStorage.getItem("locale");if(l==="ko"||l==="en")document.documentElement.lang=l;}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${notoSansKr.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">
        <Providers>
          <a
            href="#main"
            className="glass-strong fixed top-3 left-3 z-[100] -translate-y-20 rounded-full px-4 py-2 text-sm font-medium transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <AmbientBackground />
          <CursorTrail />
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
