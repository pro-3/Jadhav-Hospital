import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TreatmentsGrid from "@/components/TreatmentsGrid";
import CTASection from "@/components/CTASection";
import { treatments } from "@/lib/data/treatments";
import { hospital } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Treatments",
  description: `Conditions treated at ${hospital.name}, from diabetes and hypertension to women's health — in ${hospital.location}.`,
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Conditions We Treat"
        title="A dedicated care path for every condition."
        body="Each treatment area has its own detailed guide — symptoms, causes, our approach, and answers to common questions."
      />
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-28">
        <TreatmentsGrid items={treatments} />
      </section>
      <CTASection />
    </>
  );
}
