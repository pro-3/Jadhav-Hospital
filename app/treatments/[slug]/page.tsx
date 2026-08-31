import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, AlertTriangle } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import TreatmentsGrid from "@/components/TreatmentsGrid";
import { treatments, getTreatmentBySlug, getMarathiTreatmentContent } from "@/lib/data/treatments";
import { hospital } from "@/lib/data/site";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatmentBySlug(slug);
  if (!t) return {};

  return {
    title: t.seoKeyword,
    description: `${t.summary} Personalised ${t.name.toLowerCase()} in ${hospital.location} by ${hospital.founder} at ${hospital.name}.`,
    openGraph: {
      title: `${t.seoKeyword} | ${hospital.name}`,
      description: t.summary,
      type: "article",
    },
    alternates: {
      canonical: `/treatments/${t.slug}`,
    },
  };
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <div>
        <h3 className="font-display text-[20px] text-bark-deep">{title}</h3>
        <ul className="mt-4 space-y-2.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 font-body text-[15px] leading-relaxed text-ink/70">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

function SectionList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <Reveal key={item}>
          <li className="surface-card flex items-start gap-3 rounded-2xl bg-card p-6 font-body text-[15px] leading-relaxed text-ink/75">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
            {item}
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

export default async function TreatmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = getTreatmentBySlug(slug);
  if (!t) notFound();

  const related = treatments.filter((x) => x.slug !== t.slug).slice(0, 3);
  const content = getMarathiTreatmentContent(t);
  const hasEmergencyWarnings = Array.isArray(content.emergencyWarningSigns) && content.emergencyWarningSigns.length > 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: t.seoKeyword,
    about: { "@type": "MedicalCondition", name: t.name },
    description: t.summary,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jadhavhospital.in/" },
        { "@type": "ListItem", position: 2, name: "Treatments", item: "https://www.jadhavhospital.in/treatments" },
        { "@type": "ListItem", position: 3, name: t.name, item: `https://www.jadhavhospital.in/treatments/${t.slug}` },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero eyebrow={t.category} title={t.name} subtitle={content.condition} body={`${content.condition} विषयी योग्य माहिती, तपासणी आणि वैयक्तिक काळजीसाठी मार्गदर्शन.`} />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-4xl px-5 pt-8 md:px-8">
        <ol className="flex flex-wrap items-center gap-1.5 font-ui text-[12px] text-ink/50">
          <li><Link href="/" className="hover:text-bark">Home</Link></li>
          <ChevronRight size={12} />
          <li><Link href="/treatments" className="hover:text-bark">Treatments</Link></li>
          <ChevronRight size={12} />
          <li className="text-ink/75">{t.name}</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-4xl px-5 py-16 md:px-8 lg:py-20">
        <Reveal>
          <p className="font-body text-[17px] leading-relaxed text-ink/75">
            {content.overview}
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-8 md:px-8">
        <div className="grid gap-12 sm:grid-cols-2">
          <ListBlock title="Symptoms" items={content.symptoms} />
          <ListBlock title="Common Causes" items={content.causes} />
          <ListBlock title="Risk Factors" items={content.risks} />
          <ListBlock title="Diagnosis" items={content.diagnosis} />
        </div>
      </section>

      <section className="mt-20 bg-sand lg:mt-24">
        <div className="mx-auto max-w-4xl px-5 py-20 md:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Treatment Path"
            title="Available Treatments"
            body="तपासणीच्या निष्कर्षांनुसार औषधे, सल्ला आणि फॉलो-अप ठरवला जातो."
          />
          <div className="mt-10">
            <SectionList items={content.approach} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 md:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Supportive Care"
          title="Ayurvedic Support"
          body="आयुर्वेदिक सल्ला तुमच्या वैयक्तिक परिस्थितीला धरून दिला जातो आणि तो प्रत्यक्ष वैद्यकीय तपासणीची जागा घेत नाही."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {content.diet.map((item) => (
            <Reveal key={item}>
              <div className="rounded-2xl border border-hairline bg-card p-6 font-body text-[14px] leading-relaxed text-ink/70">
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-4xl px-5 py-20 md:px-8 lg:py-24">
          <SectionHeading
            eyebrow={`At ${hospital.shortName}`}
            title="Modern Medical Support"
            body="आवश्यकतेनुसार आधुनिक तपासण्या, औषधोपचार आणि पुढील संदर्भ दिला जातो."
          />
          <div className="mt-10">
            <SectionList items={content.approach} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 md:px-8 lg:py-24">
        <SectionHeading eyebrow="Living Well" title="Diet Recommendations" body="आहारात साधे, नियमित आणि तुमच्या स्थितीनुसार बदल फायदेशीर ठरतात." />
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {content.diet.map((item) => (
            <Reveal key={item}>
              <div className="rounded-2xl border border-hairline bg-card p-6 font-body text-[14px] leading-relaxed text-ink/70">
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 md:px-8 lg:py-24">
        <SectionHeading eyebrow="Daily Care" title="Lifestyle Guidance" body="झोप, हालचाल, ताण नियंत्रण आणि फॉलो-अप हेही उपचाराइतकेच महत्त्वाचे आहेत." />
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {content.approach.slice(0, 4).map((item) => (
            <Reveal key={item}>
              <div className="rounded-2xl border border-hairline bg-card p-6 font-body text-[14px] leading-relaxed text-ink/70">
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 md:px-8 lg:py-24">
        <SectionHeading eyebrow="Questions Patients Ask" title="Frequently Asked Questions" />
        <div className="mt-10">
          <FAQ items={content.faqs} />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-6 md:px-8">
        <Reveal>
          <div className="flex gap-3 rounded-[20px] border border-hairline bg-sand p-6">
            <AlertTriangle size={20} className="mt-0.5 shrink-0 text-clay" />
            <p className="font-body text-[13px] leading-relaxed text-ink/60">
              <strong className="text-ink/80">Medical Disclaimer:</strong> {content.medicalDisclaimer} स्वतःचे निदान किंवा औषधोपचार करू नका.
            </p>
          </div>
        </Reveal>
      </section>

      {hasEmergencyWarnings && (
        <section className="mx-auto max-w-4xl px-5 pb-12 md:px-8">
          <SectionHeading eyebrow="Emergency Care" title="Emergency Warning Signs" body="खालील लक्षणे दिसल्यास त्वरित वैद्यकीय मदत घ्या." />
          <div className="mt-10">
            <SectionList items={content.emergencyWarningSigns ?? []} />
          </div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-8">
        <Reveal>
          <div className="flex gap-3 rounded-[20px] border border-hairline bg-sand p-6">
            <AlertTriangle size={20} className="mt-0.5 shrink-0 text-clay" />
            <p className="font-body text-[13px] leading-relaxed text-ink/60">
              <strong className="text-ink/80">Medical Disclaimer:</strong> ही माहिती केवळ सामान्य मार्गदर्शनासाठी आहे; प्रत्यक्ष डॉक्टरांच्या तपासणीचा पर्याय नाही. {hospital.founder} किंवा {hospital.name} येथील तज्ज्ञांच्या तपासणीनंतरच उपचार ठरवले जातात. या माहितीवरून स्वतःचे निदान किंवा औषधोपचार करू नका.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 lg:pb-32">
        <SectionHeading eyebrow="Related" title="Other Conditions We Manage" body="इतर आरोग्यतक्रारींसाठी माहिती आणि मार्गदर्शन पहा." />
        <div className="mt-10">
          <TreatmentsGrid items={related} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
