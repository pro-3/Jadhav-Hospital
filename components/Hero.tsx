"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import { hospital, stats } from "@/lib/data/site";
import Counter from "./Counter";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bark-deep pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-32">
        <div className="flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="font-ui text-[12px] uppercase tracking-[0.24em] text-clay-soft"
          >
            {hospital.location} &middot; Est. Multispeciality Care
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease }}
            className="text-balance mt-5 text-[42px] leading-[1.08] text-linen sm:text-[54px] lg:text-[60px]"
          >
            {hospital.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
            className="mt-6 max-w-md font-body text-[17px] leading-relaxed text-linen/70"
          >
            {hospital.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="group flex items-center gap-2 rounded-full bg-sage px-7 py-3.5 font-ui text-[14px] font-medium text-linen transition-colors hover:bg-sage-deep"
            >
              Book Appointment
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/treatments"
              className="flex items-center gap-2 rounded-full border border-linen/25 px-7 py-3.5 font-ui text-[14px] font-medium text-linen transition-colors hover:bg-linen/10"
            >
              Explore Treatments
            </Link>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`}
            className="mt-8 flex w-fit items-center gap-2.5 font-ui text-[13px] text-linen/60"
          >
            <PhoneCall size={15} className="text-sage" />
            24×7 Emergency &nbsp;
            <span className="text-linen/90">{hospital.emergencyPhone}</span>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] lg:aspect-auto lg:h-[560px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1400&auto=format&fit=crop"
            alt="Clean, modern corridor inside Jadhav Multispeciality Hospital"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bark-deep/70 via-transparent to-transparent" />
        </motion.div>
      </div>

      {/* Signature overlapping trust strip — breaks the hero/section boundary */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
        className="relative z-10 mx-5 -mb-16 rounded-[24px] bg-card px-6 py-8 shadow-2xl shadow-bark-deep/20 sm:mx-8 sm:px-10 md:mx-auto md:-mb-20 md:max-w-5xl md:px-14 md:py-10 lg:-mb-24"
      >
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <p className="font-display text-[30px] text-bark-deep md:text-[38px]">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 font-ui text-[12px] leading-tight text-ink/60">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
