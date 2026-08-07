import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Treatment, treatmentVisuals } from "@/lib/data/treatments";

const marathiSummaries: Record<string, string> = {
  diabetes: "रक्तातील साखर नियंत्रणात ठेवण्यासाठी तपासणी, औषधे, आहार आणि नियमित मार्गदर्शन.",
  hypertension: "रक्तदाब नियंत्रणात ठेवून हृदय, मेंदू आणि मूत्रपिंडांचे आरोग्य जपण्यासाठी नियमित काळजी.",
  thyroid: "थायरॉईडच्या बदलांची योग्य तपासणी आणि आवश्यक ते उपचार व फॉलो-अप.",
  "kidney-disorders": "मूत्रपिंडांच्या तक्रारींसाठी वेळेवर तपासणी, मार्गदर्शन आणि सातत्यपूर्ण काळजी.",
  "liver-disease": "यकृताच्या आरोग्यासाठी तपासणी, उपचार आणि जीवनशैलीविषयक मार्गदर्शन.",
  "joint-disorders": "सांधेदुखी, कडकपणा आणि हालचालीतील त्रासासाठी वैयक्तिक मार्गदर्शन.",
  "digestive-disorders": "पचनाच्या तक्रारी समजून घेऊन योग्य तपासणी व उपचारांची दिशा.",
  "skin-disorders": "त्वचेच्या वारंवार होणाऱ्या तक्रारींसाठी वैद्यकीय सल्ला आणि काळजी.",
  "respiratory-diseases": "श्वास घेण्यातील त्रास आणि श्वसनविषयक तक्रारींसाठी मार्गदर्शन.",
  "ent-disorders": "कान, नाक आणि घशाच्या तक्रारींसाठी योग्य तपासणी व उपचार.",
  "piles-treatment": "मूळव्याध व संबंधित तक्रारींसाठी सल्ला, तपासणी आणि पुढील काळजी.",
  "hair-disorders": "केस गळणे व टाळूच्या तक्रारींसाठी कारणांनुसार मार्गदर्शन.",
  "womens-health": "महिलांच्या आरोग्यविषयक तक्रारींसाठी संवेदनशील आणि गोपनीय सल्ला.",
};

export function TreatmentCard({ t }: { t: Treatment }) {
  return (
    <div>
      <Link
        href={`/treatments/${t.slug}`}
        className="surface-card group flex h-full flex-col overflow-hidden rounded-2xl bg-card transition-[box-shadow,transform,border-color] hover:-translate-y-1 hover:border-clay-soft/45 hover:shadow-[var(--shadow-card-hover)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-sand">
          <Image src={treatmentVisuals[t.slug].image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        </div>
        <div className="flex flex-1 flex-col p-7 md:p-8">
          <p className="font-ui text-[11px] uppercase tracking-[0.16em] text-sage-deep">
            {t.category}
          </p>
          <h3 className="mt-3 font-display text-[22px] leading-snug text-bark-deep">
            {t.name}
            <span className="font-devanagari mt-1 block text-[17px] font-normal text-clay">({treatmentVisuals[t.slug].marathiName})</span>
          </h3>
          <p className="mt-2.5 font-body text-[14px] leading-relaxed text-ink/60">
            {marathiSummaries[t.slug] ?? t.summary}
          </p>
          <div className="mt-6 flex items-center gap-2 font-ui text-[13px] font-medium text-bark">
            Learn More
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function TreatmentsGrid({ items }: { items: Treatment[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {items.map((t) => (
        <TreatmentCard key={t.slug} t={t} />
      ))}
    </div>
  );
}
