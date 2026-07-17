"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, hospital } from "@/lib/data/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-hairline/80 bg-linen/95 backdrop-blur-md shadow-[0_8px_24px_rgba(69,53,41,0.05)]"
          : "border-transparent bg-transparent"
      )}
      style={{ transitionTimingFunction: "var(--ease-editorial)" }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8 md:py-5">
        <Link href="/" className="group flex flex-col leading-none rounded-md">
          <span
            className={cn(
              "font-display text-xl md:text-2xl transition-colors",
              scrolled || open ? "text-bark" : "text-bark"
            )}
          >
            Jadhav
          </span>
          <span className="font-ui text-[10px] md:text-[11px] tracking-[0.22em] uppercase text-clay">
            Multispeciality Hospital
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-md py-2 font-ui text-[13px] uppercase tracking-[0.08em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-sage after:transition-transform hover:text-sage hover:after:scale-x-100",
                pathname === link.href ? "text-sage" : "text-ink/80"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`}
            className="rounded-md py-2 font-ui text-[13px] text-bark hover:text-sage-deep"
          >
            <Phone size={15} className="text-sage" strokeWidth={2} />
            {hospital.emergencyPhone}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-bark px-5 py-2.5 font-ui text-[13px] font-medium text-linen shadow-sm shadow-bark/20 hover:-translate-y-0.5 hover:bg-sage hover:shadow-md active:translate-y-0"
          >
            Book Appointment
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-transparent text-bark hover:border-hairline hover:bg-sand active:scale-95 lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline/70 bg-linen shadow-[0_12px_24px_rgba(69,53,41,0.06)] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={cn(
                    "rounded-xl px-3 py-3.5 font-ui text-[15px] transition-colors hover:bg-sand",
                    pathname === link.href
                      ? "bg-sand text-sage-deep"
                      : "text-ink"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={closeMenu}
                className="mt-2 rounded-full bg-bark px-5 py-3.5 text-center font-ui text-[14px] font-medium text-linen shadow-sm shadow-bark/20 active:scale-[0.98]"
              >
                Book Appointment
              </Link>
              <a
                href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`}
                onClick={closeMenu}
                className="mt-1 flex items-center justify-center gap-2 py-3 font-ui text-[13px] text-bark"
              >
                <Phone size={15} className="text-sage" />
                Emergency: {hospital.emergencyPhone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
