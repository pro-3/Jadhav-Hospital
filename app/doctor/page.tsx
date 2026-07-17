import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import DoctorSection from "@/components/DoctorSection";
import CTASection from "@/components/CTASection";
import { doctor, hospital } from "@/lib/data/site";

export const metadata: Metadata = {
  title: `${doctor.name} — Founder & Chief Physician`,
  description: `Meet ${doctor.name}, ${doctor.credentials}, founder of ${hospital.name} in ${hospital.location}.`,
};

export default function DoctorPage() {
  return (
    <>
      <PageHero
        eyebrow="Founder & Chief Physician"
        title={doctor.name}
        body={`${doctor.credentials} — dedicated to Karanja Lad since the hospital's founding.`}
      />
      <DoctorSection />
      <CTASection />
    </>
  );
}
