import Link from "next/link";
import { about } from "@/data/site";
import { FillText } from "./FillText";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowRight, Glyph, Heading, Section } from "./ui";

export function About() {
  return (
    <Section id="about">
      <Reveal>
        <p className="kicker">About</p>
        <Heading className="mt-5">
          We are <em>builders first.</em>
        </Heading>
      </Reveal>

      <FillText
        text={about.statement}
        className="display mt-8 max-w-5xl text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold leading-[1.18]"
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal>
          <p className="text-lg leading-relaxed text-soft">{about.detail}</p>
          <p className="mt-5 text-lg leading-relaxed text-soft">{about.detail2}</p>
          <dl className="mt-8 border-t border-line">
            {about.glance.map((item) => (
              <div key={item.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                <dt className="text-sm text-soft">{item.label}</dt>
                <dd className="font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/work/enterprise-iam" className="link-line mt-6">
            Read the IAM case study
            <ArrowRight />
          </Link>
        </Reveal>

        <ul className="grid gap-4 lg:sticky lg:top-28 lg:self-start">
          {about.principles.map((principle, i) => (
            <Reveal as="li" key={principle.title} index={i}>
              <Tilt max={4} className="lift group card flex items-start gap-5 p-6">
                <span className="tile">
                  <Glyph name={principle.icon} />
                </span>
                <div>
                  <h3 className="display text-xl">{principle.title}</h3>
                  <p className="mt-2 leading-relaxed text-soft">{principle.body}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
