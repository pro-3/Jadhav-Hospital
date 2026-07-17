import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      {eyebrow && (
        <Reveal>
          <p
            className={cn(
              "font-ui text-[12px] uppercase tracking-[0.22em]",
              light ? "text-sand" : "text-sage-deep"
            )}
          >
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2
          className={cn(
            "text-balance mt-3 text-[34px] leading-[1.12] md:text-[46px]",
            light ? "text-linen" : "text-bark-deep"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {body && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "mt-5 font-body text-[16px] leading-relaxed",
              light ? "text-linen/70" : "text-ink/70"
            )}
          >
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}
