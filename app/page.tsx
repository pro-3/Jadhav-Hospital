import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import DoctorSection from "@/components/DoctorSection";
import FacilitiesGrid from "@/components/FacilitiesGrid";
import TreatmentsGrid from "@/components/TreatmentsGrid";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { treatments } from "@/lib/data/treatments";
import { faqs } from "@/lib/data/site";

export default function Home() {
  return (
    <>
      <Hero />
      
      <WhyChooseUs />
      <DoctorSection compact />

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Inside the Hospital"
            title="Facilities built for real emergencies, not just brochures."
            body="आपत्कालीन परिस्थितीपासून नियमित तपासणीपर्यंत, आवश्यक सुविधा एकाच ठिकाणी उपलब्ध आहेत."
          />
          <Reveal>
            <Link
              href="/facilities"
              className="text-link group hidden gap-2 font-ui text-[14px] font-medium text-bark sm:flex"
            >
              View all facilities
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12">
          <FacilitiesGrid limit={8} />
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Conditions We Treat"
              title="A dedicated care path for every condition we manage."
              body="तक्रार समजून घेणे, योग्य तपासणी आणि पुढील काळजीची स्पष्ट दिशा—हे प्रत्येक उपचाराचे केंद्र आहे."
            />
            <Reveal>
              <Link
                href="/treatments"
              className="text-link group hidden gap-2 font-ui text-[14px] font-medium text-bark sm:flex"
              >
                  View all treatments
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12">
            <TreatmentsGrid items={treatments.slice(0, 6)} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-32">
        <SectionHeading
          eyebrow="A Look Inside"
          title="Clean wards. Calm corridors. A place that feels like care."
        />
        <div className="mt-12">
          <Gallery />
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-32">
          <SectionHeading
            eyebrow="Trusted by Karanja Families"
            title="Stories from people we've cared for."
            align="center"
          />
          <div className="mt-12">
            <Testimonials />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 md:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Common Questions"
          title="Before you visit."
          align="center"
        />
        <div className="mt-12">
          <FAQ items={faqs} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
