import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://portfolio-three-taupe-87.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Luís Silva — Full-Stack Software Engineer",
    template: "%s · Luís Silva",
  },
  description:
    "Full-Stack Software Engineer (5+ years) based in São Paulo, Brazil (GMT-3). Production systems at 21M-user scale, engineering leadership, Rust/WASM, and AI-first workflows.",
  keywords: [
    "Luís Silva",
    "Full-Stack Software Engineer",
    "Software Engineer Brazil",
    "TypeScript",
    "Next.js",
    "Svelte",
    "Rust",
    "WebAssembly",
    "AI-first engineering",
    "São Paulo",
  ],
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Luís Silva — Full-Stack Software Engineer",
    description:
      "Production systems at 21M-user scale, engineering leadership, AI-first workflows, open-source WASM engines, and award-winning fintech builds.",
    url: siteUrl,
    siteName: "Luís Silva — Engineering Portfolio",
    type: "website",
    locale: "en_US",
    alternateLocale: "pt_BR",
    images: [
      {
        url: "/images/hero-editorial.jpg",
        width: 1280,
        height: 720,
        alt: "Luís Silva — Full-Stack Software Engineer Editorial Plate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luís Silva — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer based in São Paulo (GMT-3). 21M-user migrations, team leadership, and AI-first engineering.",
    images: ["/images/hero-editorial.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-Stack Software Engineer",
  url: siteUrl,
  email: profile.links.mailto,
  sameAs: [profile.links.github, profile.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressCountry: "BR",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <PreferencesProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[var(--rule-strong)] focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--ink)]"
          >
            Skip to main content
          </a>
          <Header />
          <div className="mx-auto max-w-5xl editorial-rail">
            <main id="main-content">{children}</main>
          </div>
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
