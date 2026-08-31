import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import DoctorSection from "@/components/DoctorSection";
import CTASection from "@/components/CTASection";
import { doctor, hospital } from "@/lib/data/site";

export const metadata: Metadata = {
  title: `${doctor.name} — Founder & Chief Physician`,
  description: `${doctor.name}, ${doctor.credentials} — ${hospital.name} चे संस्थापक आणि मुख्य वैद्यक, ${hospital.location} येथे.`,
};

export default function DoctorPage() {
  return (
    <>
      <PageHero
        eyebrow="Founder & Chief Physician"
        title={doctor.name}
        body={`${doctor.credentials} — रुग्णालयाच्या स्थापनेपासून करंजा लाडमधील कुटुंबांच्या सेवेसाठी समर्पित.`}
      />
      <DoctorSection />
      <CTASection />
    </>
  );
}
