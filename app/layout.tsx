import type { Metadata, Viewport } from "next";
import { Fredoka, Kantumruy_Pro, Noto_Sans_KR } from "next/font/google";
import { Providers } from "@/components/providers/providers";
import { AmbientBackground } from "@/components/animations/ambient-background";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

// One face for the whole site: Fredoka, a rounded sans. It is variable on
// both weight and width, so headings and body text are real cuts of the same
// family rather than one weight faux-bolded.
const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// Khmer script font. Not preloaded: the Khmer glyph file is only fetched once
// Khmer text is actually rendered, so English/Korean visitors never pay for it.
const kantumruyPro = Kantumruy_Pro({
  variable: "--font-kantumruy",
  subsets: ["khmer"],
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
    alternateLocale: ["ko_KR", "km_KH"],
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
    { media: "(prefers-color-scheme: dark)", color: "#17161a" },
    { media: "(prefers-color-scheme: light)", color: "#ece4d6" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Applies the stored theme before first paint to avoid a flash of the wrong
 * theme. Light (cream paper) is the default; only an explicit "dark"
 * preference overrides it.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t="light";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;var l=localStorage.getItem("locale");if(l==="en"||l==="ko"||l==="km")document.documentElement.lang=l;}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fredoka.variable} ${notoSansKr.variable} ${kantumruyPro.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Motion serialises each scroll-reveal's `initial` state into the HTML
            as an inline `opacity: 0`, so with JavaScript off every section
            below the hero renders blank. Inline styles outrank a stylesheet,
            hence !important. */}
        <noscript>
          <style>{`.reveal,[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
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
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
