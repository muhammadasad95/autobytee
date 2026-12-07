import Link from "next/link";
import { about } from "@/data/site";
import { FillText } from "./FillText";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowRight, Glyph, Heading, Section } from "./ui";

export function About() {
  return (
    <Section id="about">
      <p className="kicker">About</p>
      <Heading className="mt-5">
        We are <em>builders first.</em>
      </Heading>

      <FillText
        text={about.statement}
        className="display mt-10 max-w-5xl text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold leading-[1.18]"
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <Reveal>
          <p className="text-lg leading-relaxed text-soft">{about.detail}</p>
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

        <ul className="grid gap-5 sm:grid-cols-2">
          {about.principles.map((principle, i) => (
            <Reveal as="li" key={principle.title} index={i % 2}>
              <Tilt max={5} className="group card h-full p-6">
                <span className="tile">
                  <Glyph name={principle.icon} />
                </span>
                <h3 className="display mt-5 text-xl">{principle.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-soft">{principle.body}</p>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
