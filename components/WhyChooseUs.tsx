"use client";

import { motion } from "framer-motion";
import { HeartHandshake } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { whyChooseUs } from "@/lib/data/site";

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-20 pb-20 md:px-8 lg:pt-24">
      <SectionHeading
        eyebrow="Why Families Choose Us"
        title="Medicine that treats you like a neighbour, not a number."
        body="आपल्या कुटुंबाच्या आरोग्यासाठी समजूतदार, जवळची आणि विश्वासार्ह सेवा."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-hairline bg-hairline sm:grid-cols-2">
        {whyChooseUs.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="bg-linen p-8 transition-colors hover:bg-card md:p-10"
          >
            <HeartHandshake className="text-sage" size={26} strokeWidth={1.6} />
            <h3 className="mt-5 font-display text-[21px] text-bark-deep">
              {item.title}
            </h3>
            <p className="mt-3 font-body text-[15px] leading-relaxed text-ink/65">
              {item.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
