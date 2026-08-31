import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TreatmentsGrid from "@/components/TreatmentsGrid";
import CTASection from "@/components/CTASection";
import { treatments } from "@/lib/data/treatments";
import { hospital } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Treatments",
  description: `${hospital.name} येथे दिल्या जाणाऱ्या उपचारांची माहिती — मधुमेह, उच्च रक्तदाब, महिला आरोग्य आणि अधिक, ${hospital.location}.`,
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Conditions We Treat"
        title="A dedicated care path for every condition."
        body="प्रत्येक उपचारासाठी स्वतंत्र मार्गदर्शक — लक्षणे, कारणे, आमचा दृष्टिकोन आणि वारंवार विचारले जाणारे प्रश्न."
      />
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-28">
        <TreatmentsGrid items={treatments} />
      </section>
      <CTASection />
    </>
  );
}
