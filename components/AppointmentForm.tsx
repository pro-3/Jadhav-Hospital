"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { treatments } from "@/lib/data/treatments";

const fieldClass =
  "w-full rounded-xl border border-hairline bg-linen px-4 py-3.5 font-body text-[15px] text-ink placeholder:text-ink/40 focus:border-sage focus:bg-card";

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
    const department = (
      form.elements.namedItem("department") as HTMLSelectElement
    ).value;
    const date = (form.elements.namedItem("date") as HTMLInputElement).value;
    const notes = (form.elements.namedItem("notes") as HTMLTextAreaElement).value;

    const message = `🏥 *Appointment Request*

  *Name:* ${name}
  *Phone:* ${phone}
  *Department:* ${department || "General Consultation"}
  *Preferred Date:* ${date || "Not specified"}

  *Reason / Symptoms:*
  ${notes || "Not provided"}

  Please confirm my appointment. Thank you.`;

    const whatsappNumber = "919421556715"; // Replace with hospital WhatsApp number

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");

    setSubmitted(true);

    form.reset();
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-2xl bg-sand px-8 py-14 text-center"
      >
        <CheckCircle2 className="text-sage-deep" size={40} strokeWidth={1.6} />
        <h3 className="mt-5 font-display text-[24px] text-bark-deep">
          Request received
        </h3>
        <p className="mt-2 max-w-sm font-body text-[15px] leading-relaxed text-ink/65">
          Continue in WhatsApp

          We&apos;ve prepared your appointment request.

          Please press &quot;Send&quot; in WhatsApp to submit it to our hospital.

          Our team will contact you to confirm your appointment.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-ui text-[12px] uppercase tracking-[0.1em] text-ink/60">
            Full Name
          </label>
          <input id="name" name="name" required className={fieldClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block font-ui text-[12px] uppercase tracking-[0.1em] text-ink/60">
            Phone Number
          </label>
          <input id="phone" name="phone" type="tel" required className={fieldClass} placeholder="10-digit mobile number" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="department" className="mb-2 block font-ui text-[12px] uppercase tracking-[0.1em] text-ink/60">
            Department / Concern
          </label>
          <select id="department" name="department" className={fieldClass} defaultValue="">
            <option value="" disabled>
              Select a concern
            </option>
            <option value="general">General Consultation</option>
            {treatments.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.shortName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="date" className="mb-2 block font-ui text-[12px] uppercase tracking-[0.1em] text-ink/60">
            Preferred Date
          </label>
          <input id="date" name="date" type="date" className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-2 block font-ui text-[12px] uppercase tracking-[0.1em] text-ink/60">
          Anything we should know? (optional)
        </label>
        <textarea id="notes" name="notes" rows={4} className={fieldClass} placeholder="Briefly describe your symptoms or reason for visit" />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-bark py-4 font-ui text-[14px] font-medium text-linen shadow-sm shadow-bark/20 hover:-translate-y-0.5 hover:bg-sage hover:shadow-md active:translate-y-0 sm:w-auto sm:px-10"
      >
        Request Appointment
      </button>
      <p className="font-body text-[12px] text-ink/45">
        This form sends a request only — for emergencies, please call our
        24×7 line directly instead of waiting for a callback.
      </p>
    </form>
  );
}
