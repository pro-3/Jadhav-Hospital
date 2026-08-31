import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { hospital, navLinks } from "@/lib/data/site";
import { treatments } from "@/lib/data/treatments";

export default function Footer() {
  return (
    <footer className="bg-bark-deep text-linen">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1.1fr] md:gap-10">
          <div>
            <span className="font-display text-2xl">Jadhav</span>
            <p className="mt-1 font-ui text-[11px] uppercase tracking-[0.22em] text-clay-soft">
              Multispeciality Hospital
            </p>
            <p className="mt-5 max-w-xs font-body text-[15px] leading-relaxed text-linen/70">
              करंजा लाड परिसरातील कुटुंबांसाठी आधुनिक सुविधा, विश्वासार्ह वैद्यकीय सल्ला आणि आपुलकीची काळजी. {hospital.founder} यांच्या मार्गदर्शनाखाली सेवा.
            </p>
          </div>

          <div>
            <h3 className="font-ui text-[12px] uppercase tracking-[0.16em] text-clay-soft">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="rounded-sm font-body text-[14px] text-linen/75 hover:text-linen"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-ui text-[12px] uppercase tracking-[0.16em] text-clay-soft">
              Treatments
            </h3>
            <ul className="mt-5 space-y-3">
              {treatments.slice(0, 6).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/treatments/${t.slug}`}
                    className="rounded-sm font-body text-[14px] text-linen/75 hover:text-linen"
                  >
                    {t.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/treatments"
                  className="font-body text-[14px] text-sage transition-colors hover:text-linen"
                >
                  View all treatments →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-ui text-[12px] uppercase tracking-[0.16em] text-clay-soft">
              Reach Us
            </h3>
            <ul className="mt-5 space-y-4 font-body text-[14px] text-linen/75">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-sage" />
                {hospital.addressLine}
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-sage" />
                <a href={`tel:${hospital.phone.replace(/\s/g, "")}`}>
                  {hospital.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-sage" />
                <a href={`mailto:${hospital.email}`}>{hospital.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-sage" />
                {hospital.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-linen/10 pt-8 font-ui text-[12px] text-linen/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} {hospital.name}. सर्व हक्क राखीव.
          </p>
          <p>Designed &amp; built by Skuffy Technologies</p>
        </div>
      </div>
    </footer>
  );
}
