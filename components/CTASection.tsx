import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hospital } from "@/lib/data/site";
import Reveal from "./Reveal";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-bark-deep">
      <div className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8 md:py-32">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.24em] text-clay-soft">
            Your Health, Close to Home
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="text-balance mt-4 text-[34px] leading-[1.12] text-linen md:text-[46px]">
            Care that remembers your name — book your visit today.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group flex items-center gap-2 rounded-full bg-sage px-8 py-3.5 font-ui text-[14px] font-medium text-linen transition-colors hover:bg-sage-deep"
            >
              Book Appointment
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`}
              className="rounded-full border border-linen/25 px-8 py-3.5 font-ui text-[14px] font-medium text-linen transition-colors hover:bg-linen/10"
            >
              {hospital.emergencyPhone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
