"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data/site";

export default function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <motion.figure
          key={t.name}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="surface-card rounded-2xl bg-card p-8 md:p-9"
        >
          <Quote className="text-clay-soft" size={26} strokeWidth={1.5} />
          <blockquote className="mt-5 font-body text-[15px] leading-relaxed text-ink/75">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 border-t border-hairline pt-5 font-ui text-[13px]">
            <span className="text-bark-deep font-medium">{t.name}</span>
            <span className="text-ink/50"> — {t.context}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
