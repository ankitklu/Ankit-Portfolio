import { skills, exploring } from "../data/work";
import { Chip, Reveal, SectionHead } from "./ui";

export default function Skills() {
  // Every tech name once, for the drifting marquee between the grid and the footer line.
  const all = skills.flatMap((s) => s.items);

  return (
    <section id="skills" className="section skills" data-tint="peri">
      <div className="wrap">
        <SectionHead
          num="07"
          label="Tech skills"
          title={
            <>
              The <em>toolbox</em>.
            </>
          }
          lede="Java is home turf, Node and TypeScript run most of my backends, Python is where the AI work happens. The common thread is backends that stay up."
        />

        <div className="skills__grid">
          {skills.map((s, i) => (
            <Reveal key={s.title} className="skill" delay={(i % 3) * 0.07}>
              <p className="skill__num mono">{String(i + 1).padStart(2, "0")}</p>
              <h3>{s.title}</h3>
              <p className="skill__blurb">{s.blurb}</p>
              <div className="chips">
                {s.items.map((it) => (
                  <Chip key={it}>{it}</Chip>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...all, ...all].map((t, i) => (
            <span key={i}>
              {t}
              <i />
            </span>
          ))}
        </div>
      </div>

      <div className="wrap">
        <Reveal className="exploring">
          <p className="mono">Currently exploring</p>
          <ul>
            {exploring.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
