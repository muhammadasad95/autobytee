import { stack } from "@/data/site";
import { Container } from "./ui";

/**
 * Strip of the tools we build with, drifting right to left.
 * The list is rendered twice so the loop has no seam; the second copy is
 * hidden from assistive tech. Pauses on hover and with the hero's pause button,
 * and turns into a plain wrapping list under reduced motion.
 */
export function Marquee() {
  return (
    <div className="bg-ground pb-20 pt-8 md:pb-24">
      <Container>
        <div className="marquee border-y border-line py-6">
          <div className="marquee-track">
            {[false, true].map((copy) => (
              <ul
                key={String(copy)}
                aria-hidden={copy || undefined}
                aria-label={copy ? undefined : "Technologies we build with"}
                className="marquee-group"
              >
                {stack.map((name) => (
                  <li key={name} className="font-display whitespace-nowrap text-lg font-medium text-faint">
                    {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
