import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { hospital } from "@/lib/data/site";
import { ShieldCheck, HeartHandshake, Stethoscope, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `${hospital.name} ची स्थापना, मूल्ये आणि रुग्णकेंद्रित दृष्टिकोन ${hospital.location} येथे.`,
};

const values = [
  { icon: ShieldCheck, title: "Ethical First", body: "प्रत्येक सल्ला आपल्या घरच्या व्यक्तीसाठी असता तर जसा दिला असता, तसाच दिला जातो — अनावश्यक तपासणी नाही, अवाजवी बिल नाही." },
  { icon: HeartHandshake, title: "Compassion in Practice", body: "काळजी ही केवळ अचूक उपचार नसते; रुग्णाला दारात पाऊल टाकताच मिळणारा विश्वासही तितकाच महत्त्वाचा असतो." },
  { icon: Stethoscope, title: "Clinical Rigor", body: "आधुनिक तपासण्या आणि पुराव्यावर आधारित उपचार, शहरातील मोठ्या रुग्णालयांइतक्याच काटेकोरपणे दिले जातात." },
  { icon: Home, title: "Rooted in Karanja", body: "हे रुग्णालय खास या परिसरासाठी उभे केले आहे — सहज उपलब्ध, परवडणारे आणि जवळचे." },
];

const timeline = [
  { year: "Founding", text: "डॉ. सचिन जाधव यांनी करंजा लाडमध्ये लहान सल्ला केंद्रातून सुरुवात केली, आंतररुग्ण चिकित्सा केंद्रित सेवा देण्याच्या उद्देशाने." },
  { year: "Expansion", text: "नंतर हे केंद्र २४×७ आपत्कालीन सेवा आणि रुग्णालयातील फार्मसीसह पूर्ण मल्टिस्पेशालिटी रुग्णालयात विकसित झाले." },
  { year: "Diagnostics", text: "डिजिटल एक्स-रे आणि २४ तास पॅथॉलॉजी लॅब जोडल्यामुळे तपासण्यांची संपूर्ण सोय एका छताखाली उपलब्ध झाली." },
  { year: "Today", text: "आज हे रुग्णालय करंजा लाड आणि आसपासच्या गावांतील हजारो कुटुंबांसाठी विश्वासार्ह आरोग्यसाथी आहे." },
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
