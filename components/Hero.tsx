import { bookingHref, hero, services } from "@/data/site";
import { HeroWave } from "./HeroWave";

export function Hero() {
  return (
    <section id="top" className="hero relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* 3D terrain: fills the lower part of the stage and reacts to the pointer */}
      <div className="hero-terrain absolute inset-x-0 bottom-0 -z-10 h-[46%] sm:h-[52%]">
        <HeroWave />
      </div>

      <div className="rise mx-auto w-full max-w-7xl px-5 pt-32 sm:px-10 sm:pt-40">
        <h1 className="font-display max-w-5xl text-balance text-[clamp(2.9rem,8.2vw,7.5rem)] font-semibold leading-[0.95]">
          {hero.headline}
        </h1>
        <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-haze sm:text-xl">{hero.sub}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={bookingHref} className="btn btn-volt">
            Request a proposal
          </a>
          <a href="#projects" className="btn btn-ghost">
            See our work
          </a>
        </div>
      </div>

      {/* Quick index of what we build */}
      <nav aria-label="Services" className="mx-auto mt-auto w-full max-w-7xl px-5 pb-8 pt-[38vh] sm:px-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#eaf0ff]/80">
          {services.map((service) => (
            <li key={service.title}>
              <a href="#services" className="transition-colors hover:text-volt">
                {service.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
