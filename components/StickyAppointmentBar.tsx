import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { hospital } from "@/lib/data/site";

export default function StickyAppointmentBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-px bg-hairline lg:hidden [padding-bottom:env(safe-area-inset-bottom)]">
      <a
        href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`}
        className="flex flex-1 items-center justify-center gap-2 bg-sand py-4 font-ui text-[13px] font-medium text-bark active:bg-hairline"
      >
        <Phone size={17} />
        Call Now
      </a>
      <Link
        href="/contact"
        className="flex flex-[1.4] items-center justify-center gap-2 bg-bark py-4 font-ui text-[13px] font-medium text-linen active:bg-bark-deep"
      >
        <CalendarCheck size={17} />
        Book Appointment
      </Link>
    </div>
  );
}
