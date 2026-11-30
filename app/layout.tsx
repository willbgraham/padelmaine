import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = "https://padelmaine.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Maine Padel Club | Coming to Portland, Maine",
    template: "%s | Maine Padel Club",
  },
  description:
    "Maine's first premier padel club, coming to Portland, Maine. Join the Priority Access list for the fastest-growing racket sport in the world.",
  keywords: [
    "padel",
    "padel club",
    "Maine padel",
    "padel courts Maine",
    "racket sports Maine",
    "padel investment",
    "padel membership",
    "indoor padel",
    "outdoor padel",
    "Portland Maine",
    "padel New England",
  ],
  authors: [{ name: "Maine Padel Club" }],
  creator: "Maine Padel Club",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Maine Padel Club",
    title: "Maine Padel Club | Coming to Portland, Maine",
    description:
      "The fastest-growing racket sport in the world is coming to Maine's largest city. Join the Priority Access list today.",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Maine Padel Club | Coming to Portland, Maine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maine Padel Club | Coming to Portland, Maine",
    description:
      "The fastest-growing racket sport in the world is coming to Maine's largest city. Join the Priority Access list today.",
    images: ["/api/og"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        {/* Structured Data: SportsActivityLocation + Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "SportsActivityLocation",
                  "@id": `${siteUrl}/#sports-location`,
                  name: "Maine Padel Club",
                  description:
                    "Maine's first premier padel club, opening in phases in Portland, Maine: a temporary outdoor court, then a three-court indoor club with a coffee shop and bar, then a restaurant, lounge, terrace and covered outdoor stadium court.",
                  url: siteUrl,
                  image: `${siteUrl}/api/og`,
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Portland",
                    addressLocality: "Portland",
                    addressRegion: "ME",
                    postalCode: "04101",
                    addressCountry: "US",
                  },
                  sport: "Padel",
                  email: "william@padelmaine.com",
                  amenityFeature: [
                    { "@type": "LocationFeatureSpecification", name: "3 Indoor Courts", value: true },
                    { "@type": "LocationFeatureSpecification", name: "Coffee Shop & Bar", value: true },
                    { "@type": "LocationFeatureSpecification", name: "Men's & Women's Locker Rooms", value: true },
                    { "@type": "LocationFeatureSpecification", name: "Restaurant, Lounge & Terrace", value: true },
                    { "@type": "LocationFeatureSpecification", name: "Covered Outdoor Stadium Court", value: true },
                  ],
                  potentialAction: {
                    "@type": "ReserveAction",
                    target: {
                      "@type": "EntryPoint",
                      urlTemplate: `${siteUrl}/#priority-access`,
                      actionPlatform: "https://schema.org/DesktopWebPlatform",
                    },
                    name: "Join Priority Access List",
                  },
                },
                {
                  "@type": "Organization",
                  "@id": `${siteUrl}/#organization`,
                  name: "Maine Padel Club",
                  url: siteUrl,
                  logo: `${siteUrl}/logo_final.png`,
                  email: "william@padelmaine.com",
                  description:
                    "Maine's first premier padel club, bringing the world's fastest-growing racket sport to Portland, Maine.",
                  founder: {
                    "@type": "Person",
                    name: "William Graham",
                    jobTitle: "Club Director",
                  },
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Portland",
                    addressLocality: "Portland",
                    addressRegion: "ME",
                    postalCode: "04101",
                    addressCountry: "US",
                  },
                },
                {
                  "@type": "FAQPage",
                  "@id": `${siteUrl}/#faq`,
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "What is padel?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Padel is a racket sport played on an enclosed glass-walled court about one-third the size of a tennis court. It combines elements of tennis and squash, and is easy for beginners to pick up while offering depth for advanced players. It is the fastest-growing racket sport in the world with over 25 million players across 78 countries.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Where is Maine Padel located?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Maine Padel Club is located in Portland, Maine — Maine's largest and most vibrant city.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "How many padel courts will there be?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "The club is opening in phases. Phase 1 is a single temporary outdoor court, planned for April 1, 2027. Phase 2 is a three-court indoor club, and Phase 3 adds a covered outdoor stadium court.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "How much does it cost to play padel at Maine Padel?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Court bookings are available in 90-minute sessions ranging from $60 to $120 per court depending on peak or off-peak timing. Monthly membership plans are also available starting at $89/month (Explorer), $149/month (Club), and $199/month (Unlimited).",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Is padel easy to learn?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. Most people can learn the basics of padel within their first hour of play. The smaller court size and underhand serve make it accessible to players of all ages and fitness levels.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "How can I sign up to play at Maine Padel?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Visit padelmaine.com and join the Priority Access list to be among the first to play when the club opens. Priority Access members receive early membership offers, exclusive event invitations, and founding member benefits.",
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="overflow-x-hidden" suppressHydrationWarning>
        {children}
        <Analytics />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LK30FLNC8W"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LK30FLNC8W');
          `}
        </Script>
      </body>
    </html>
  );
}
