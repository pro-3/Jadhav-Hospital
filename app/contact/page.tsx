import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import AppointmentForm from "@/components/AppointmentForm";
import Reveal from "@/components/Reveal";
import { hospital } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact & Appointments",
  description: `Book an appointment or reach ${hospital.name} in ${hospital.location}. Emergency line open 24×7.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's take care of it."
        body="Book an appointment below, or call our emergency line any time — day or night."
      />

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-[26px] text-bark-deep">
                Reach us directly
              </h2>
            </Reveal>
            <div className="mt-8 space-y-6">
              <Reveal delay={0.05}>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-sage-deep">
                    <MapPin size={19} />
                  </span>
                  <div>
                    <p className="font-ui text-[13px] uppercase tracking-[0.08em] text-ink/50">Address</p>
                    <p className="mt-1 font-body text-[15px] text-ink/80">{hospital.addressLine}</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-sage-deep">
                    <Phone size={19} />
                  </span>
                  <div>
                    <p className="font-ui text-[13px] uppercase tracking-[0.08em] text-ink/50">Phone</p>
                    <a href={`tel:${hospital.phone.replace(/\s/g, "")}`} className="mt-1 block font-body text-[15px] text-ink/80">
                      {hospital.phone}
                    </a>
                    <a href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`} className="font-body text-[15px] text-bark">
                      {hospital.emergencyPhone} (Emergency, 24×7)
                    </a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-sage-deep">
                    <Mail size={19} />
                  </span>
                  <div>
                    <p className="font-ui text-[13px] uppercase tracking-[0.08em] text-ink/50">Email</p>
                    <a href={`mailto:${hospital.email}`} className="mt-1 block font-body text-[15px] text-ink/80">
                      {hospital.email}
                    </a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-sage-deep">
                    <Clock size={19} />
                  </span>
                  <div>
                    <p className="font-ui text-[13px] uppercase tracking-[0.08em] text-ink/50">Hours</p>
                    <p className="mt-1 font-body text-[15px] text-ink/80">{hospital.hours}</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <div className="mt-10 overflow-hidden rounded-2xl border border-hairline">
                <iframe
                  title="Map to Jadhav Multispeciality Hospital"
                  src="https://maps.google.com/maps?q=Karanja%20Lad%2C%20Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="h-64 w-full grayscale"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-sand p-7 md:p-10">
              <h2 className="font-display text-[26px] text-bark-deep">
                Book an appointment
              </h2>
              <p className="mt-2 font-body text-[14px] text-ink/60">
                Fill this in and our front desk will confirm your slot by phone.
              </p>
              <div className="mt-8">
                <AppointmentForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
