import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { treatments, getTreatmentBySlug, getMarathiTreatmentContent } from "@/lib/data/treatments";
import { hospital } from "@/lib/data/site";

const treatment = getTreatmentBySlug("child-care")!;
const content = getMarathiTreatmentContent(treatment);

export const metadata: Metadata = {
  title: "Child Care",
  description: `बालआरोग्य सल्ला, वाढीची काळजी आणि सामान्य आजारांसाठी मार्गदर्शन at ${hospital.name}.`,
};

export default function ChildCarePage() {
  const related = treatments.filter((item) => item.slug !== treatment.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Child Care" title="Child Care" subtitle={content.condition} body="लहान मुलांच्या आरोग्याबाबत शांत, स्पष्ट आणि समजण्यास सोपा सल्ला. लक्षणांनुसार तपासणी, वाढीचे निरीक्षण आणि आवश्यक मार्गदर्शन यावर भर." />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-8 lg:grid-cols-[1fr_.95fr] lg:py-20">
        <div>
          <SectionHeading eyebrow="Overview" title="लहान मुलांचे आरोग्य समजून घेणे" body={content.overview} />
          <div className="mt-10 rounded-[22px] bg-sand p-7">
            <p className="font-ui text-[12px] uppercase tracking-[.16em] text-sage-deep">Consultation can include</p>
            <div className="mt-5 grid gap-3">
              {content.approach.map((item) => <p key={item} className="flex gap-3 text-[15px] text-ink/75"><Check size={18} className="shrink-0 text-sage" />{item}</p>)}
            </div>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-[0_16px_36px_rgba(69,53,41,0.12)]">
          <Image src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=1100" alt="Child care consultation" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <SectionHeading eyebrow="Patient Guidance" title="कधी तपासणी करावी?" body="ताप, भूक कमी होणे, वारंवार संसर्ग, वजन न वाढणे किंवा झोपेत बदल दिसत असतील तर डॉक्टरांचा सल्ला घ्या." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.symptoms.map((item) => <div key={item} className="rounded-[20px] border border-hairline bg-card p-6 text-[15px] leading-relaxed text-ink/70">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mt-10"><FAQ items={content.faqs} /></div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8 lg:pb-28">
        <SectionHeading eyebrow="Choose Your Health Problem" title="इतर आरोग्यतक्रारी" body="कुटुंबाच्या आरोग्यासाठी संबंधित आजारांचे मार्गदर्शकही पहा." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} href={`/treatments/${item.slug}`} className="surface-card group rounded-[20px] border border-hairline bg-card p-6 transition-transform hover:-translate-y-1">
              <h3 className="font-display text-[20px] text-bark-deep">{item.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/65">{item.summary}</p>
              <p className="mt-5 inline-flex items-center gap-2 font-ui text-[13px] font-medium text-bark">Read More <ArrowRight size={15} /></p>
            </Link>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
