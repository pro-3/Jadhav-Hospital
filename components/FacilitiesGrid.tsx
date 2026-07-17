"use client";

import { motion } from "framer-motion";
import {
  Siren, BedDouble, DoorOpen, Wind, Activity, HeartPulse, Droplet,
  Gauge, Waves, Stethoscope, UserRound, Leaf, PillBottle, ScanLine,
  FlaskConical, ShieldCheck, Dumbbell, LucideIcon,
} from "lucide-react";
import { facilities } from "@/lib/data/site";

const icons: LucideIcon[] = [
  Siren, BedDouble, DoorOpen, Wind, Activity, HeartPulse, Droplet,
  Gauge, Waves, Stethoscope, UserRound, Leaf, PillBottle, ScanLine,
  FlaskConical, ShieldCheck, Dumbbell,
];

export default function FacilitiesGrid({ limit }: { limit?: number }) {
  const list = limit ? facilities.slice(0, limit) : facilities;

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5 lg:grid-cols-4">
      {list.map((f, i) => {
        const Icon = icons[i % icons.length];
        return (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: (i % 8) * 0.035, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl bg-card p-6 transition-[box-shadow,transform,border-color] hover:border-clay-soft/40 hover:shadow-[var(--shadow-card-hover)] md:p-7"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-sage-deep">
              <Icon size={20} strokeWidth={1.7} />
            </span>
            <h3 className="mt-5 font-display text-[17px] leading-snug text-bark-deep">
              {f.title}
            </h3>
            <p className="mt-1.5 font-body text-[13px] leading-snug text-ink/55">
              {f.note}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
