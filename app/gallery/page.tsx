import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import CTASection from "@/components/CTASection";
import { hospital } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `A look inside ${hospital.name} — wards, corridors, and care in ${hospital.location}.`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="A Look Inside"
        title="Clean wards. Calm corridors."
        body="A hospital should feel like a place of care, not just treatment."
      />
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-28">
        <Gallery />
      </section>
      <CTASection />
    </>
  );
}
