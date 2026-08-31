import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hospital } from "@/lib/data/site";
import Reveal from "./Reveal";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-bark-deep">
      <div className="mx-auto max-w-4xl px-5 py-28 text-center md:px-8 md:py-36">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.24em] text-clay-soft">
            तुमचे आरोग्य, तुमच्या जवळ
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="text-balance mt-4 text-[34px] leading-[1.12] text-linen md:text-[46px]">
            तुमच्या आरोग्याची काळजी समजून घेणारी सेवा—आजच भेट निश्चित करा.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="group flex items-center gap-2 rounded-full bg-sage px-8 py-3.5 font-ui text-[14px] font-medium text-linen shadow-md shadow-black/15 hover:-translate-y-0.5 hover:bg-sage-deep hover:shadow-lg active:translate-y-0"
            >
                Book Appointment
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`}
              className="rounded-full border border-linen/25 px-8 py-3.5 font-ui text-[14px] font-medium text-linen hover:-translate-y-0.5 hover:border-linen/45 hover:bg-linen/10 active:translate-y-0"
            >
              {hospital.emergencyPhone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
