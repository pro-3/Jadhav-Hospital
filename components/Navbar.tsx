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
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled
          ? "bg-linen/90 backdrop-blur-md shadow-[0_1px_0_0_var(--color-hairline)]"
          : "bg-transparent"
      )}
      style={{ transitionTimingFunction: "var(--ease-editorial)" }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex flex-col leading-none group">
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
                "font-ui text-[13px] uppercase tracking-[0.08em] transition-colors hover:text-sage",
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
            className="flex items-center gap-2 font-ui text-[13px] text-bark"
          >
            <Phone size={15} className="text-sage" strokeWidth={2} />
            {hospital.emergencyPhone}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-bark px-5 py-2.5 font-ui text-[13px] font-medium text-linen transition-colors hover:bg-sage"
          >
            Book Appointment
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-bark lg:hidden"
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
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-linen lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={cn(
                    "rounded-xl px-3 py-3.5 font-ui text-[15px]",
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
                className="mt-2 rounded-full bg-bark px-5 py-3.5 text-center font-ui text-[14px] font-medium text-linen"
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
