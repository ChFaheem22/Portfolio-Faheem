import "./globals.css";
import SiteShell from "./components/site-shell";

const siteUrl = "https://faheemdev.vercel.app/";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Faheem - Frontend & Mobile Engineer",
    template: "%s | Faheem",
  },
  description:
    "Software engineering student and frontend developer in Lahore. I build web and mobile apps with React, Next.js, Flutter and MERN.",
  keywords: [
    "Faheem",
    "Frontend Developer",
    "React",
    "Next.js",
    "MERN Stack",
    "Flutter",
    "Lahore",
  ],
  authors: [{ name: "Faheem" }],
  openGraph: {
    title: "Faheem Frontend Engineer",
    description:
      "Portfolio of Faheem, a frontend developer in Lahore building web and mobile apps.",
    url: siteUrl,
    siteName: "Faheem Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faheem Frontend Engineer",
    description:
      "Portfolio of Faheem, a frontend developer in Lahore building web and mobile apps.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Faheem",
  jobTitle: "Frontend Developer",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  sameAs: [
    "https://github.com/ChFaheem22",
    "https://linkedin.com/in/faheemch22",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="8PLv-A6bbN2dLsDtDJJRp9wQgRRPO98b5RhH_SSFrI0" />
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');}catch(e){}})();" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
