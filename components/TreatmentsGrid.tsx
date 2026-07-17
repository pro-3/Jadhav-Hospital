"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Treatment } from "@/lib/data/treatments";

export function TreatmentCard({ t, index = 0 }: { t: Treatment; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay: (index % 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/treatments/${t.slug}`}
        className="surface-card group flex h-full flex-col justify-between rounded-2xl bg-card p-7 transition-[box-shadow,transform,border-color] hover:-translate-y-1 hover:border-clay-soft/45 hover:shadow-[var(--shadow-card-hover)] md:p-8"
      >
        <div>
          <p className="font-ui text-[11px] uppercase tracking-[0.16em] text-sage-deep">
            {t.category}
          </p>
          <h3 className="mt-3 font-display text-[22px] leading-snug text-bark-deep">
            {t.name}
          </h3>
          <p className="mt-2.5 font-body text-[14px] leading-relaxed text-ink/60">
            {t.summary}
          </p>
        </div>
        <div className="mt-6 flex items-center gap-2 font-ui text-[13px] font-medium text-bark">
          Learn more
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </Link>
    </motion.div>
  );
}

export default function TreatmentsGrid({ items }: { items: Treatment[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {items.map((t, i) => (
        <TreatmentCard key={t.slug} t={t} index={i} />
      ))}
    </div>
  );
}
