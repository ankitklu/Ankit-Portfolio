import { hackathon, recognition } from "../data/work";
import { Reveal, SectionHead } from "./ui";

export default function Recognition() {
  return (
    <section id="recognition" className="section recognition" data-tint="amber">
      <div className="wrap">
        <SectionHead
          num="08"
          label="Hackathons & recognition"
          title={
            <>
              Moments that <em>counted</em>.
            </>
          }
          lede="Competitions, awards and kind words from people I’ve worked with."
        />

        <Reveal className="hack">
          <div className="hack__big" aria-hidden="true">
            <strong>{hackathon.big}</strong>
            <span className="mono">{hackathon.bigNote}</span>
          </div>
          <div className="hack__body">
            <p className="hack__tag mono">Hackathon · Finalist</p>
            <h3>
              {hackathon.by} <em>{hackathon.name}</em> ’{hackathon.year.slice(2)}
            </h3>
            <p>{hackathon.text}</p>
            <ul className="hack__meta mono">
              <li>{hackathon.place}</li>
              <li>{hackathon.team}</li>
              <li>Top {hackathon.big} · {hackathon.bigNote}</li>
            </ul>
          </div>
        </Reveal>

        <div className="recs">
          {recognition.map((r, i) => (
            <Reveal key={r.title} className="rec" delay={(i % 3) * 0.06}>
              <p className="rec__by mono">{r.by}</p>
              <h3>{r.title}</h3>
              <p>{r.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
