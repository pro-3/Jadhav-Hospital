import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctor } from "@/lib/data/site";
import Reveal from "./Reveal";

export default function DoctorSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="bg-sand">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-24 lg:py-36">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[20px] shadow-[0_16px_36px_rgba(69,53,41,0.12)] lg:mx-0">
            <Image
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=900&auto=format&fit=crop"
              alt="Dr. Sachin Jadhav, Founder and Chief Physician"
              fill
              sizes="(max-width: 1024px) 80vw, 30vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-ui text-[12px] uppercase tracking-[0.22em] text-sage-deep">
              Meet Your Physician
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-balance mt-3 text-[32px] leading-[1.1] text-bark-deep md:text-[42px]">
              {doctor.name}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-2 font-ui text-[13px] text-clay">
              {doctor.credentials} — {doctor.role}
            </p>
          </Reveal>

          <div className="mt-6 space-y-4">
            {(compact ? doctor.bio.slice(0, 1) : doctor.bio).map((p, i) => (
              <Reveal key={i} delay={0.14 + i * 0.06}>
                <p className="font-body text-[16px] leading-relaxed text-ink/70">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {doctor.focusAreas.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 font-body text-[14px] text-ink/75"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          {compact && (
            <Reveal delay={0.36}>
              <Link
                href="/doctor"
                className="group mt-8 inline-flex items-center gap-2 rounded-md py-1 font-ui text-[14px] font-medium text-bark hover:text-sage-deep"
              >
                Read Dr. Jadhav&apos;s full story
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
