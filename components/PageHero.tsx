import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <section className="bg-bark-deep pt-36 pb-24 md:pt-44 md:pb-28">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <p className="font-ui text-[12px] uppercase tracking-[0.24em] text-clay-soft">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="text-balance mt-4 text-[38px] leading-[1.1] text-linen md:text-[54px]">
            {title}
          </h1>
        </Reveal>
        {body && (
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl font-body text-[16px] leading-relaxed text-linen/65">
              {body}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
