import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import TreatmentsGrid from "@/components/TreatmentsGrid";
import { hospital } from "@/lib/data/site";
import { treatments } from "@/lib/data/treatments";

export const metadata: Metadata = {
  title: "Ayurveda Treatment in Karanja Lad",
  description: `Dr. Sachin Jadhav यांच्या मार्गदर्शनाखाली ${hospital.name} येथे आयुर्वेदिक सल्ला, पंचकर्म मार्गदर्शन आणि एकात्मिक काळजी.`,
};

const conditionSlugs = ["diabetes", "joint-disorders", "digestive-disorders", "skin-disorders", "kidney-disorders", "liver-disease", "respiratory-diseases", "piles-treatment", "hair-disorders", "womens-health"];
const conditionCards = treatments.filter((t) => conditionSlugs.includes(t.slug));
const facilities = [
  { title: "Panchakarma", text: "तुमची स्थिती, ताकद आणि गरज पाहूनच योग्य असल्यास विचारात घेतली जाणारी पारंपरिक उपचारपद्धती.", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=75&w=1100", alt: "Calm Ayurvedic treatment setting" },
  { title: "24 Hour Pharmacy", text: "गरज पडल्यास रुग्णांना औषधे आणि मार्गदर्शन सहज मिळावे म्हणून.", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=75&w=700", alt: "Pharmacy shelves" },
  { title: "24 Hour Pathology Lab", text: "सल्ला अधिक अचूक व्हावा म्हणून आवश्यक चाचण्यांची सोय.", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=75&w=700", alt: "Laboratory equipment" },
  { title: "Physiotherapy", text: "हालचाल, पुनर्वसन आणि वेदना व्यवस्थापनासाठी पूरक आधार.", image: "https://images.unsplash.com/photo-1576671414121-aa2d3b15e8e1?auto=format&fit=crop&q=75&w=700", alt: "Physiotherapy consultation" },
];
const ayurvedaFaqs = [
  { q: "आयुर्वेदिक सल्लामसलतीत काय होते?", a: "तुमच्या तक्रारी, पूर्वीचे आजार, दिनचर्या, आहार आणि आधीचे अहवाल समजून घेतल्यानंतर डॉक्टर पुढील काळजीबद्दल मार्गदर्शन करतात." },
  { q: "पंचकर्म सर्वांसाठी योग्य असते का?", a: "नाही. प्रत्येक व्यक्तीची आरोग्यस्थिती, ताकद आणि सध्याचे आजार पाहूनच ते योग्य आहे की नाही ठरवले जाते." },
  { q: "आयुर्वेद आणि आधुनिक वैद्यकीय काळजी एकत्र विचारात घेता येते का?", a: "होय, पण रुग्णाची स्थिती आणि डॉक्टरांचा सल्ला यानुसारच. दोन्हींचा समतोल जबाबदारीने राखला जातो." },
  { q: "भेटीला येताना काय आणावे?", a: "आधीचे प्रिस्क्रिप्शन, तपासणी अहवाल, सुरू असलेली औषधे आणि तुमच्या तक्रारींची थोडक्यात नोंद आणा." },
];

export default function AyurvedaPage() {
  return (
    <>
      <section className="bg-[#53613C] pt-32 text-[#F3F0DF] md:pt-40">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 md:px-8 lg:grid-cols-[1fr_.9fr] lg:items-center lg:pb-28">
          <div>
            <p className="font-ui text-[12px] uppercase tracking-[.22em] text-[#DDE4C2]">Ayurveda at Jadhav Hospital</p>
            <h1 className="mt-5 max-w-xl text-[44px] leading-[1.04] md:text-[64px]">Traditional wisdom. Thoughtful modern care.</h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#F3F0DF]/78">डॉ. सचिन जाधव यांच्या मार्गदर्शनाखाली, तुमच्या आजारपणाचा प्रकार, जीवनशैली आणि तपासण्यांचा विचार करून आयुर्वेदिक सल्ला दिला जातो.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#F3F0DF] px-6 py-3.5 font-ui text-[14px] font-medium text-[#3B342E] hover:bg-white">Book Appointment <ArrowRight size={16} /></Link>
              <a href="#conditions" className="rounded-full border border-[#F3F0DF]/35 px-6 py-3.5 font-ui text-[14px] font-medium text-[#F3F0DF] hover:bg-[#F3F0DF]/10">Explore Treatments</a>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-2xl shadow-black/20 lg:aspect-[5/6]">
            <Image src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=1200" alt="Calm Ayurvedic care environment" fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-[#F3F0DF]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:py-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
            <Image src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=75&w=900" alt="Dr. Sachin Jadhav" fill sizes="(max-width: 1024px) 90vw, 35vw" className="object-cover" />
          </div>
          <div>
            <p className="font-ui text-[12px] uppercase tracking-[.2em] text-[#7D8A55]">Physician-led Ayurveda</p>
            <h2 className="mt-3 text-[36px] leading-tight text-[#3B342E] md:text-[48px]">Dr. Sachin Jadhav</h2>
            <p className="mt-2 font-ui text-[14px] text-[#8A6A4A]">M.D. (Ayurveda) · Family Physician</p>
            <p className="mt-6 max-w-xl leading-relaxed text-[#3B342E]/75">डॉ. जाधव रुग्णाची तक्रार, अहवाल आणि दिनचर्या नीट ऐकून घेतात. त्यानंतरच सुरक्षित, वास्तववादी आणि त्या व्यक्तीस अनुरूप काळजी सुचवली जाते.</p>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-2 font-ui text-[14px] font-medium text-[#53613C]">Book a consultation <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_.85fr] lg:items-end">
          <div>
            <p className="font-ui text-[12px] uppercase tracking-[.2em] text-sage-deep">The approach</p>
            <h2 className="mt-3 text-[36px] leading-tight text-bark-deep md:text-[48px]">Rooted in daily life, guided by care.</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink/70">आयुर्वेदात आरोग्याचा विचार दिनचर्या, आहार, झोप, हालचाल आणि शरीराची अवस्था या सगळ्यांच्या संदर्भात केला जातो. येथे दिल्या जाणाऱ्या सूचना प्रत्यक्ष सल्लामसलतीनंतरच ठरतात, आणि त्या तातडीच्या किंवा आवश्यक वैद्यकीय काळजीचा पर्याय नाहीत.</p>
          </div>
          <div className="rounded-[22px] bg-sand p-7">
            <p className="font-ui text-[12px] uppercase tracking-[.16em] text-sage-deep">Consultation can include</p>
            <div className="mt-5 grid gap-3">
              {['उपचार योजना', 'आहार आणि दिनचर्या मार्गदर्शन', 'जीवनशैली फॉलो-अप', 'पंचकर्म योग्यतेचा आढावा'].map((item) => <p key={item} className="flex gap-3 text-[15px] text-ink/75"><Check size={18} className="shrink-0 text-sage" />{item}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section id="conditions" className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <p className="font-ui text-[12px] uppercase tracking-[.2em] text-sage-deep">Conditions we manage</p>
          <h2 className="mt-3 max-w-2xl text-[36px] leading-tight text-bark-deep md:text-[48px]">Explore care through the conditions that matter to you.</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-ink/70">प्रत्येक कार्ड हा आधीपासूनच्या उपचार मार्गदर्शकाकडे घेऊन जातो. प्रत्यक्ष सल्लामसलतीनंतरच तुमच्यासाठी कोणता मार्ग योग्य आहे ते ठरते.</p>
          <div className="mt-12"><TreatmentsGrid items={conditionCards} /></div>
        </div>
      </section>

      <section className="bg-[#DDE4C2]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:py-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
            <Image src="https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&q=75&w=1000" alt="Relaxing wellness treatment space" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
          <div>
            <p className="font-ui text-[12px] uppercase tracking-[.2em] text-[#53613C]">Panchakarma</p>
            <h2 className="mt-3 text-[36px] leading-tight text-[#3B342E] md:text-[48px]">A consultation-first approach.</h2>
            <p className="mt-5 leading-relaxed text-[#3B342E]/75">पंचकर्म ही शास्त्रीय आयुर्वेदिक उपचारांची एक मालिका आहे. कोणती पद्धत योग्य आहे, ती केव्हा करावी, आणि ती तुमच्या सध्याच्या स्थितीस सुसंगत आहे का, हे सर्व प्रत्यक्ष सल्ल्यानंतरच ठरते.</p>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-2 font-ui text-[14px] font-medium text-[#53613C]">Discuss suitability <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <p className="font-ui text-[12px] uppercase tracking-[.2em] text-sage-deep">Hospital facilities</p>
        <h2 className="mt-3 max-w-2xl text-[36px] leading-tight text-bark-deep md:text-[48px]">Care supported by a multispeciality hospital.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <article className="group relative min-h-[420px] overflow-hidden rounded-[24px] bg-bark-deep md:row-span-2">
            <Image src={facilities[0].image} alt={facilities[0].alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-75 transition-transform duration-500 group-hover:scale-[1.03]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bark-deep via-bark-deep/70 to-transparent p-8 text-linen">
              <p className="font-ui text-[11px] uppercase tracking-[.18em] text-sage">Featured facility</p>
              <h3 className="mt-2 text-[30px]">{facilities[0].title}</h3>
              <p className="mt-2 max-w-sm text-linen/75">{facilities[0].text}</p>
            </div>
          </article>
          <div className="grid gap-5 sm:grid-cols-3 md:grid-cols-1">
            {facilities.slice(1).map((facility) => (
              <article key={facility.title} className="group overflow-hidden rounded-[20px] border border-hairline bg-card sm:flex md:block">
                <div className="relative aspect-[16/10] sm:w-[42%] md:w-full">
                  <Image src={facility.image} alt={facility.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-[19px] text-bark-deep">{facility.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink/60">{facility.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:py-28">
          <div>
            <p className="font-ui text-[12px] uppercase tracking-[.2em] text-sage-deep">Integrative care</p>
            <h2 className="mt-3 text-[36px] leading-tight text-bark-deep md:text-[48px]">One hospital, patient-focused guidance.</h2>
            <p className="mt-5 leading-relaxed text-ink/70">आधुनिक वैद्यकीय सुविधा आणि आयुर्वेदिक तज्ज्ञता रुग्णाच्या आजारपणानुसार, वैयक्तिक गरजेनुसार आणि वैद्यकीय तपासणीनुसार एकत्रितपणे वापरली जाते.</p>
          </div>
          <div className="rounded-[22px] bg-[#53613C] p-8 text-[#F3F0DF]">
            <p className="font-ui text-[11px] uppercase tracking-[.18em] text-[#DDE4C2]">Diet & lifestyle guidance</p>
            <h3 className="mt-3 text-[28px]">Support for the habits that shape wellbeing.</h3>
            <p className="mt-4 leading-relaxed text-[#F3F0DF]/75">सल्लामसलतीत आहार, रोजची दिनचर्या, हालचाल, झोप, ताण व्यवस्थापन आणि प्रतिबंधक सवयींबद्दल प्रत्यक्ष उपयोगी मार्गदर्शन दिले जाऊ शकते.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 md:px-8 lg:py-28">
        <p className="text-center font-ui text-[12px] uppercase tracking-[.2em] text-sage-deep">Common questions</p>
        <h2 className="mt-3 text-center text-[36px] leading-tight text-bark-deep md:text-[48px]">Before your consultation.</h2>
        <div className="mt-10"><FAQ items={ayurvedaFaqs} /></div>
      </section>
      <CTASection />
    </>
  );
}
