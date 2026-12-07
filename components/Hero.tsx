import { assurances, cta, hero, site, whatsappUrl } from "@/data/site";
import { FingerprintField } from "./FingerprintField";
import { HeroStage } from "./HeroStage";
import { Parallax } from "./Parallax";
import { Assurances, Chat, Container } from "./ui";

export function Hero() {
  return (
    <section className="hero pb-16 pt-28 md:pt-36 lg:pb-24">
      <FingerprintField />
      <Container>
        <div className="grid items-center gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="chip rise" style={{ "--i": -3 } as React.CSSProperties}>
              <span className="dot" />
              {site.availability}
            </p>

            <h1 className="display mt-6 text-[clamp(1.7rem,8.6vw,4.2rem)] lg:whitespace-nowrap lg:text-[min(4.7vw,4.6rem)]">
              {hero.lines.map((line, i) => (
                <span key={line} className="hero-line">
                  <span style={{ "--i": i } as React.CSSProperties}>{line}</span>
                </span>
              ))}
              <span className="hero-line">
                <span style={{ "--i": hero.lines.length } as React.CSSProperties}>
                  <em>{hero.accent}</em>
                </span>
              </span>
            </h1>

            <p className="rise mt-7 max-w-[38rem] text-lg leading-relaxed text-soft md:text-[1.2rem]" style={{ "--i": 0 } as React.CSSProperties}>
              {hero.sub}
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ "--i": 1 } as React.CSSProperties}>
              <a href={cta.href} className="btn btn-primary">
                {cta.label}
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn btn-wa">
                <Chat />
                Chat on WhatsApp
              </a>
            </div>

            <div className="rise" style={{ "--i": 2 } as React.CSSProperties}>
              <Assurances items={assurances} className="mt-9" />
            </div>
          </div>

          <div className="flex justify-center lg:justify-end min-[1440px]:-mr-20 min-[1700px]:-mr-36">
            <Parallax mode="leave" amount={90}>
              <HeroStage />
            </Parallax>
          </div>
        </div>
      </Container>
    </section>
  );
}
