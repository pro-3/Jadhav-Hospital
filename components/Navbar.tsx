"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data/site";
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const mobileLinks = [...navLinks, { href: "/contact", label: "Contact" }];

  return <header className={cn("fixed top-0 z-50 w-full border-b border-hairline/80 bg-linen/95 text-bark shadow-[0_8px_24px_rgba(69,53,41,0.05)] backdrop-blur-md transition-all duration-300", scrolled && "shadow-[0_8px_24px_rgba(69,53,41,0.08)]")} style={{ transitionTimingFunction: "var(--ease-editorial)" }}>
    <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-8 md:py-4">
      <Link href="/" className="flex min-w-0 items-center gap-3 rounded-md" aria-label="Jadhav Multispeciality Hospital home">
        <Image src="/jadhav_logo.png" alt="" width={58} height={58} priority sizes="(max-width: 640px) 42px, 58px" className="h-[42px] w-[42px] shrink-0 object-contain sm:h-[48px] sm:w-[48px] lg:h-[56px] lg:w-[56px]" />
        <span className="flex min-w-0 flex-col leading-none">
          <span className="font-devanagari max-w-[210px] text-[15px] font-semibold leading-[1.18] text-bark sm:max-w-[280px] sm:text-[18px] lg:max-w-none lg:text-[21px]">जाधव मल्टिस्पेशालिटी हॉस्पिटल</span>
          <span className="mt-1 hidden font-ui text-[8px] uppercase tracking-[.16em] text-clay xl:block">Jadhav Multispeciality Hospital</span>
        </span>
      </Link>

      <div className="hidden items-center gap-7 xl:gap-8 lg:flex">
        {navLinks.map((link) => <Link key={link.href} href={link.href} className={cn("relative rounded-md py-2 font-ui text-[12px] uppercase tracking-[.07em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-sage after:transition-transform hover:text-sage hover:after:scale-x-100", pathname === link.href ? "text-sage" : "text-ink/80")}>{link.label}</Link>)}
      </div>

      <div className="hidden lg:flex"><Link href="/contact" className="rounded-full bg-sage px-5 py-2.5 font-ui text-[13px] font-medium text-linen shadow-sm shadow-black/15 hover:-translate-y-0.5 hover:bg-sage-deep hover:shadow-md active:translate-y-0">Book Appointment</Link></div>

      <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-transparent text-bark hover:border-hairline hover:bg-sand active:scale-95 lg:hidden">{open ? <X size={22} /> : <Menu size={22} />}</button>
    </nav>

    <AnimatePresence>{open && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-hairline/70 bg-linen shadow-[0_12px_24px_rgba(69,53,41,0.06)] lg:hidden">
      <div className="flex max-h-[calc(100vh-72px)] flex-col gap-1 overflow-y-auto px-5 pb-6 pt-3">
        {mobileLinks.map((link) => <Link key={link.href} href={link.href} onClick={closeMenu} className={cn("rounded-xl px-3 py-3.5 font-ui text-[15px] transition-colors hover:bg-sand", pathname === link.href ? "bg-sand text-sage-deep" : "text-ink")}>{link.label}</Link>)}
        <Link href="/contact" onClick={closeMenu} className="mt-2 rounded-full bg-bark px-5 py-3.5 text-center font-ui text-[14px] font-medium text-linen shadow-sm shadow-bark/20 active:scale-[.98]">Book Appointment</Link>
      </div>
    </motion.div>}</AnimatePresence>
  </header>;
}
