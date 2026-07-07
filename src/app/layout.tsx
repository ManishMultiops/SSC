import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import MouseTracker from "@/components/MouseTracker";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Shree Shyam Computers | Premium Laptop & Desktop Service Center Chandigarh",
  description: "Chandigarh's most trusted computer experts. Professional MacBook, laptop, and desktop repair, sales, upgrades, custom gaming PC builds, and corporate IT support in Sector 20, Chandigarh. Same-day repair & 100% genuine parts.",
  keywords: [
    "Computer Repair Chandigarh",
    "Laptop Repair Chandigarh",
    "MacBook Repair Chandigarh",
    "Sector 20 Chandigarh Computer Shop",
    "Gaming PC Build Chandigarh",
    "Laptop Sales Chandigarh",
    "Computer Service Center",
    "Shree Shyam Computers"
  ],
  authors: [{ name: "Shree Shyam Computers" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shreeshyamcomputers.com",
    title: "Shree Shyam Computers | Premium Laptop & Desktop Service Center Chandigarh",
    description: "Chandigarh's most trusted computer experts. Professional laptop/MacBook sales & repairs. Certified engineers, original spare parts, and same-day service.",
    siteName: "Shree Shyam Computers"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        {/* Structured Schema.org Data for local business SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Shree Shyam Computers",
              "image": "https://shreeshyamcomputers.com/images/hero_repair.png",
              "@id": "https://shreeshyamcomputers.com/#localbusiness",
              "url": "https://shreeshyamcomputers.com",
              "telephone": "+917986232775",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "SCO 123, Sector 20-D",
                "addressLocality": "Chandigarh",
                "postalCode": "160020",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "30.7259",
                "longitude": "76.7861"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                  ],
                  "opens": "10:00",
                  "closes": "20:00"
                }
              ],
              "sameAs": [
                "https://www.google.com/search?q=Shree+Shyam+Computers+Chandigarh"
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased selection:bg-blue-600/20">
        <SmoothScroll>
          <MouseTracker />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
