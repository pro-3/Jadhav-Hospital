import type { Metadata } from "next";
import { Playfair_Display, Inter, Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import StickyAppointmentBar from "@/components/StickyAppointmentBar";
import AIAssistant from "@/components/AIAssistant";
import { hospital } from "@/lib/data/site";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jadhavhospital.in"),
  title: {
    default: `${hospital.name} — ${hospital.tagline}`,
    template: `%s | ${hospital.name}`,
  },
  description: hospital.subheadline,
  keywords: [
    "hospital in Karanja Lad",
    "Jadhav Multispeciality Hospital",
    "Dr. Sachin Jadhav",
    "best hospital Karanja",
    "emergency hospital Karanja Lad",
  ],
  openGraph: {
    title: `${hospital.name} — ${hospital.tagline}`,
    description: hospital.subheadline,
    url: "https://www.jadhavhospital.in",
    siteName: hospital.name,
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospital.name,
    image: "https://www.jadhavhospital.in/og-image.jpg",
    founder: {
      "@type": "Person",
      name: hospital.founder,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: hospital.addressLine,
      addressLocality: "Karanja Lad",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    telephone: hospital.phone,
    email: hospital.email,
    openingHours: "Mo-Su 00:00-24:00",
    medicalSpecialty: [
      "General Medicine",
      "Emergency Medicine",
      "Endocrinology",
      "Cardiology",
      "Nephrology",
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${manrope.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-linen text-ink antialiased">
        <MotionConfig reducedMotion="user">
          <SmoothScroll />
          <Navbar />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <StickyAppointmentBar />
          <AIAssistant />
        </MotionConfig>
      </body>
    </html>
  );
}
