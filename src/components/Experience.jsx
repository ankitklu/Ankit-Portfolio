import { experience, education, certifications, recommendations } from "../data/profile";
import { Chip, CountUp, Reveal, SectionHead } from "./ui";

const professor = recommendations.find((r) => r.id === "dinesh");

export function Experience() {
  return (
    <section id="experience" className="section experience" data-tint="amber">
      <div className="wrap">
        <SectionHead
          num="03"
          label="Experience"
          title={
            <>
              Where I’ve <em>shipped</em>.
            </>
          }
          lede="From a remote internship in New York to a full-time seat at Rupeek — every role below was won off-campus."
        />

        <ol className="xp">
          {experience.map((x, i) => (
            <Reveal as="li" key={x.company} className={"xp__row" + (x.current ? " is-current" : "")} delay={Math.min(i, 3) * 0.04}>
              <div className="xp__meta">
                <p className="xp__period mono">{x.period}</p>
                <h3 className="xp__company">
                  {x.company}
                  {x.current && <Chip tone="live">Now</Chip>}
                </h3>
                <p className="xp__role">{x.role}</p>
                {x.earlier && <p className="xp__earlier mono">{x.earlier}</p>}
                <p className="xp__place mono">{x.place}</p>
              </div>
              <div className="xp__body">
                <ul>
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="chips">
                  {x.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="section education" data-tint="peri">
      <div className="wrap">
        <SectionHead
          num="04"
          label="Education"
          title={
            <>
              The <em>foundations</em>.
            </>
          }
          lede="Strong grades, a lot of badminton, and a habit of teaching whatever I just learned."
        />

        <div className="edu">
          {education.map((e, i) => (
            <Reveal key={e.school} className="edu__card" delay={i * 0.08}>
              <div className="edu__big">
                <strong>
                  <CountUp value={e.big.value} decimals={e.big.decimals} suffix={e.big.suffix} />
                </strong>
                <span className="mono">{e.big.label}</span>
              </div>
              <div className="edu__text">
                <h3>{e.school}</h3>
                <p className="mono edu__meta">
                  {e.period} · {e.place}
                </p>
                <p className="edu__degree">{e.degree}</p>
                <ul>
                  {e.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="edu__lower">
          <Reveal className="certs">
            <h3 className="mono certs__title">Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.name}>
                  <span>{c.name}</span>
                  <span className="mono">
                    {c.by}
                    {c.when ? ` · ${c.when}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="figure" className="quote" delay={0.1}>
            <blockquote>“{professor.text.join(" ")}”</blockquote>
            <figcaption>
              <strong>{professor.name}</strong>
              <span className="mono">{professor.role}</span>
            </figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
