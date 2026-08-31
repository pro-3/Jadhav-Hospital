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
    <section className="relative overflow-x-hidden bg-bark-deep pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-24">
        <div className="flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease }}
            className="font-ui text-[12px] uppercase tracking-[0.24em] text-clay-soft"
          >
            {hospital.location} &middot; Premium Multispeciality Care
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.06, ease }}
            className="text-balance mt-6 text-[42px] leading-[1.06] text-linen sm:text-[54px] lg:text-[62px]"
          >
            {hospital.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.12, ease }}
            className="mt-6 max-w-lg font-body text-[17px] leading-relaxed text-linen/70"
          >
            {hospital.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.18, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/contact"
              className="group flex items-center gap-2 rounded-full bg-sage px-7 py-3.5 font-ui text-[14px] font-medium text-linen shadow-md shadow-black/15 hover:-translate-y-0.5 hover:bg-sage-deep hover:shadow-lg active:translate-y-0"
            >
              Book Appointment
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/treatments"
              className="flex items-center gap-2 rounded-full border border-linen/25 px-7 py-3.5 font-ui text-[14px] font-medium text-linen hover:-translate-y-0.5 hover:border-linen/45 hover:bg-linen/10 active:translate-y-0"
            >
              Explore Treatments
            </Link>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.24, ease }}
            href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`}
            className="mt-8 flex w-fit items-center gap-2.5 rounded-md py-1 font-ui text-[13px] text-linen/60 hover:text-linen"
          >
            <PhoneCall size={15} className="text-sage" />
            24×7 Emergency &nbsp;
            <span className="text-linen/90">{hospital.emergencyPhone}</span>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.04, ease }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] shadow-[0_20px_44px_rgba(0,0,0,0.18)] lg:aspect-auto lg:h-[576px]"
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

      {/* Trust strip remains in flow so the hero reserves its full height. */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.32, ease }}
        className="relative z-10 mx-5 mb-8 rounded-[20px] border border-white/70 bg-card px-6 py-8 shadow-[0_16px_40px_rgba(34,25,18,0.16)] sm:mx-8 sm:px-10 md:mx-auto md:mb-10 md:max-w-5xl md:px-14 md:py-10 lg:mb-12"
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
