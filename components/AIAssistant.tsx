"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, Phone, CalendarCheck } from "lucide-react";
import { hospital } from "@/lib/data/site";

export default function AIAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-5 z-50 lg:bottom-8 lg:right-8">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-16 right-0 w-[min(90vw,340px)] overflow-hidden rounded-3xl border border-hairline bg-card shadow-2xl"
          >
            <div className="flex items-start justify-between bg-bark px-5 py-4 text-linen">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage/90">
                  <Sparkles size={16} />
                </span>
                <div>
                  <p className="font-ui text-[13px] font-medium">Care Assistant</p>
                  <p className="font-ui text-[11px] text-linen/60">
                    Jadhav Hospital
                  </p>
                </div>
              </div>
              <button
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
                className="text-linen/70 hover:text-linen"
              >
                <X size={18} />
              </button>
            </div>
            <div className="px-5 py-5">
              <p className="font-body text-[14px] leading-relaxed text-ink/80">
                Namaste 🙏 I can help you find the right department, share
                visiting hours, or connect you with our front desk for
                anything urgent.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-bark py-3 font-ui text-[13px] font-medium text-linen transition-colors hover:bg-sage"
                >
                  <CalendarCheck size={15} />
                  Book an Appointment
                </Link>
                <a
                  href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-hairline py-3 font-ui text-[13px] font-medium text-bark transition-colors hover:bg-sand"
                >
                  <Phone size={15} />
                  Talk to Front Desk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        aria-label="Open care assistant"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-sage text-linen shadow-lg shadow-bark/20"
      >
        {open ? <X size={20} /> : <Sparkles size={20} />}
      </motion.button>
    </div>
  );
}
