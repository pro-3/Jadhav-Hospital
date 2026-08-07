import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { hospital } from "@/lib/data/site";
import { ShieldCheck, HeartHandshake, Stethoscope, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `The story, mission, and values behind ${hospital.name} in ${hospital.location}.`,
};

const values = [
  { icon: ShieldCheck, title: "Ethical First", body: "Every recommendation is one we'd make to our own family — no unnecessary tests, no inflated bills." },
  { icon: HeartHandshake, title: "Compassion in Practice", body: "Care isn't just clinical accuracy; it's how a patient feels the moment they walk through our doors." },
  { icon: Stethoscope, title: "Clinical Rigor", body: "Modern diagnostics and evidence-based treatment, held to the same standard as larger city hospitals." },
  { icon: Home, title: "Rooted in Karanja", body: "Built for this community specifically — accessible, affordable, and close to home." },
];

const timeline = [
  { year: "Founding", text: "Dr. Sachin Jadhav opens a small consultation practice in Karanja Lad, focused on internal medicine." },
  { year: "Expansion", text: "The practice grows into a full multispeciality hospital with 24×7 emergency care and an on-site pharmacy." },
  { year: "Diagnostics", text: "Digital X-ray and a 24-hour pathology lab are added, bringing full diagnostics under one roof." },
  { year: "Today", text: "A trusted family hospital serving thousands of patients across Karanja Lad and neighbouring villages." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Built for Karanja, by a doctor who never left."
        body="दर्जेदार आरोग्यसेवेसाठी शहरात जाण्याची गरज पडू नये, या विचारातून जाधव मल्टिस्पेशालिटी हॉस्पिटलची सुरुवात झाली."
      />

      <section className="mx-auto max-w-4xl px-5 py-24 md:px-8 lg:py-28">
        <Reveal>
          <p className="font-body text-[18px] leading-relaxed text-ink/75">
            {hospital.name} ची स्थापना करंजा लाड आणि परिसरातील कुटुंबांना दर्जेदार व आपुलकीची वैद्यकीय सेवा मिळावी या उद्देशाने झाली. छोट्या सल्ला केंद्रापासून सुरू झालेला हा प्रवास आज बहुविशेषज्ञ रुग्णालयापर्यंत पोहोचला आहे; तरीही रुग्णाला ओळखून काळजी घेण्याचा विश्वास कायम आहे.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-5 font-body text-[18px] leading-relaxed text-ink/75">
            आज येथे २४×७ आपत्कालीन तयारी, आवश्यक निदान सुविधा आणि प्रत्येक भेटीकडे समान लक्ष देणारी टीम उपलब्ध आहे.
          </p>
        </Reveal>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-32">
          <SectionHeading eyebrow="What We Stand For" title="Our values, in practice." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="surface-card h-full rounded-2xl bg-card p-7 md:p-8">
                  <v.icon className="text-sage" size={24} strokeWidth={1.6} />
                  <h3 className="mt-4 font-display text-[18px] text-bark-deep">
                    {v.title}
                  </h3>
                  <p className="mt-2 font-body text-[14px] leading-relaxed text-ink/60">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 md:px-8 lg:py-32">
        <SectionHeading eyebrow="Our Journey" title="How we grew — one patient at a time." />
        <div className="mt-14 space-y-0">
          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 0.08}>
              <div className="flex gap-6 border-t border-hairline py-8 first:border-t-0 md:gap-12">
                <span className="w-28 shrink-0 font-ui text-[13px] uppercase tracking-[0.1em] text-sage-deep md:w-40">
                  {item.year}
                </span>
                <p className="font-body text-[15px] leading-relaxed text-ink/70">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
