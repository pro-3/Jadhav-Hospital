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
        body="२४×७ आपत्कालीन सेवांपासून आवश्यक निदान सुविधांपर्यंत, रुग्णांच्या गरजेसाठी सज्ज असलेली व्यवस्था."
      />
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-28">
        <FacilitiesGrid />
      </section>
      <CTASection />
    </>
  );
}
