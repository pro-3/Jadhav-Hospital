import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Treatment, treatmentVisuals } from "@/lib/data/treatments";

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
            {t.summary}
          </p>
          <div className="mt-6 flex items-center gap-2 font-ui text-[13px] font-medium text-bark">
            Learn more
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
