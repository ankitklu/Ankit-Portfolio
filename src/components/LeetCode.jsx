import { useRef } from "react";
import { useInView } from "motion/react";
import { leetcode as lc } from "../data/work";
import { links } from "../data/profile";
import { CountUp, LinkButton, Reveal, SectionHead } from "./ui";

const fmt = (n) => n.toLocaleString("en-US");

export default function LeetCode() {
  const barsRef = useRef(null);
  const topicsRef = useRef(null);
  const barsIn = useInView(barsRef, { once: true, margin: "0px 0px -15% 0px" });
  const topicsIn = useInView(topicsRef, { once: true, margin: "0px 0px -15% 0px" });

  const solved = lc.difficulty.reduce((a, d) => a + d.solved, 0);
  const maxTopic = Math.max(...lc.topics.map((t) => t.n));

  return (
    <section id="leetcode" className="section leetcode" data-tint="ember">
      <div className="wrap">
        <SectionHead
          num="09"
          label="Problem solving"
          title={
            <>
              The <em>daily grind</em>.
            </>
          }
          lede={`${fmt(lc.solved)} LeetCode problems, a Knight badge and a 1912 contest rating. Consistency is the only trick — most of it written in Java.`}
        />

        {/* Headline numbers — plain stat tiles, no chart needed */}
        <ul className="stats">
          <Reveal as="li" className="stat">
            <strong>
              <CountUp value={lc.solved} />
            </strong>
            <span>problems solved</span>
            <em className="mono">of {fmt(lc.total)} on LeetCode</em>
          </Reveal>
          <Reveal as="li" className="stat" delay={0.06}>
            <strong>
              <CountUp value={lc.rating} />
            </strong>
            <span>contest rating</span>
            <em className="mono">{lc.contests} contests · Knight</em>
          </Reveal>
          <Reveal as="li" className="stat" delay={0.12}>
            <strong>
              Top <CountUp value={lc.topPercent} decimals={1} suffix="%" />
            </strong>
            <span>of contest participants</span>
            <em className="mono">
              rank {fmt(lc.globalRank)} of {fmt(lc.participants)}
            </em>
          </Reveal>
          <Reveal as="li" className="stat" delay={0.18}>
            <strong>
              <CountUp value={lc.languages[0].n} />
            </strong>
            <span>solved in Java</span>
            <em className="mono">my home language</em>
          </Reveal>
        </ul>

        <div className="lc__charts">
          {/* Difficulty: ordered data → one hue, light→deep; 2px surface gaps; direct labels */}
          <Reveal className="chart" delay={0.05}>
            <h3 className="chart__title">By difficulty</h3>
            <div className={"dbar" + (barsIn ? " is-in" : "")} ref={barsRef} role="img" aria-label={lc.difficulty.map((d) => `${d.name} ${d.solved}`).join(", ")}>
              {lc.difficulty.map((d, i) => (
                <div
                  key={d.name}
                  className="dbar__seg"
                  style={{ flexGrow: d.solved, "--c": d.color, "--i": i }}
                  tabIndex={0}
                  data-tip={`${d.name}: ${d.solved} of ${fmt(d.of)} (${((d.solved / d.of) * 100).toFixed(0)}%)`}
                />
              ))}
            </div>
            <ul className="dlegend">
              {lc.difficulty.map((d) => (
                <li key={d.name}>
                  <i style={{ background: d.color }} aria-hidden="true" />
                  <span>{d.name}</span>
                  <strong>{d.solved}</strong>
                  <em className="mono">
                    {Math.round((d.solved / solved) * 100)}% of mine · {((d.solved / d.of) * 100).toFixed(0)}% of all
                  </em>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Topics: one series, ranked, single hue, value labels */}
          <Reveal className="chart" delay={0.1}>
            <h3 className="chart__title">Most-solved topics</h3>
            <ol className={"topics" + (topicsIn ? " is-in" : "")} ref={topicsRef}>
              {lc.topics.map((t, i) => (
                <li key={t.name} style={{ "--w": t.n / maxTopic, "--i": i }}>
                  <span className="topics__name">{t.name}</span>
                  <span className="topics__track">
                    <i />
                  </span>
                  <span className="topics__n mono">{t.n}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="lc__foot" delay={0.05}>
          <ul className="badges" aria-label="LeetCode badges">
            {lc.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <LinkButton href={links.leetcode} variant="ghost">
            LeetCode profile
          </LinkButton>
          <LinkButton href={links.codechef} variant="link">
            CodeChef 3★
          </LinkButton>
        </Reveal>

        <details className="tableview">
          <summary className="mono">View the data as a table</summary>
          <table>
            <caption className="sr">LeetCode problems solved by difficulty and topic (snapshot December 2026)</caption>
            <thead>
              <tr>
                <th scope="col">Group</th>
                <th scope="col">Solved</th>
              </tr>
            </thead>
            <tbody>
              {lc.difficulty.map((d) => (
                <tr key={d.name}>
                  <th scope="row">{d.name}</th>
                  <td>
                    {d.solved} of {fmt(d.of)}
                  </td>
                </tr>
              ))}
              {lc.topics.map((t) => (
                <tr key={t.name}>
                  <th scope="row">{t.name}</th>
                  <td>{t.n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </section>
  );
}
