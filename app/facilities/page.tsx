import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FacilitiesGrid from "@/components/FacilitiesGrid";
import CTASection from "@/components/CTASection";
import { hospital } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Facilities",
  description: `Emergency care, diagnostics, and patient facilities available at ${hospital.name}.`,
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Inside the Hospital"
        title="Every facility a real emergency needs."
        body="From 24×7 emergency response to on-site diagnostics — built to be ready, not just present."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
        <FacilitiesGrid />
      </section>
      <CTASection />
    </>
  );
}
