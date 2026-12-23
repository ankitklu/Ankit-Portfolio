import { links, recommendations } from "../data/profile";
import { LinkButton, Reveal, SectionHead } from "./ui";

export const initials = (name) =>
  name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/** Every recommendation from LinkedIn, in full, right under the hero. */
export default function Recommendations() {
  return (
    <section id="recommendations" className="section letters-sec" data-tint="amber" aria-labelledby="letters-title">
      <div className="wrap">
        <SectionHead
          num="00"
          label="Recommendations"
          title={
            <span id="letters-title">
              In the words of people I’ve <em>worked with</em>.
            </span>
          }
          lede={`${recommendations.length} recommendations from mentors, managers, teammates and a professor, copied from LinkedIn exactly as they wrote them.`}
        />

        <div className="letters">
          {recommendations.map((r, i) => (
            <Reveal as="article" className="letter" key={r.id} delay={(i % 2) * 0.08}>
              <header className="letter__who">
                <span className="letter__avatar" aria-hidden="true">
                  {initials(r.name)}
                </span>
                <div>
                  <h3>{r.name}</h3>
                  <p className="mono">{r.role}</p>
                </div>
              </header>
              <blockquote className="letter__text">
                {r.text.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </blockquote>
              <footer className="letter__foot mono">
                <span>{r.relation}</span>
                <time>{r.date}</time>
              </footer>
            </Reveal>
          ))}
        </div>

        <Reveal className="letters__more">
          <LinkButton href={links.linkedinRecommendations} variant="ghost">
            See them on LinkedIn
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
