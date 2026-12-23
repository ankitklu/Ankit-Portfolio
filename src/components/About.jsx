import { useRef } from "react";
import { useInView } from "motion/react";
import { profile } from "../data/profile";
import { Reveal, SectionHead } from "./ui";

const TERMINAL = [
  { cmd: "whoami", out: ["ankit — software engineer @ rupeek, bengaluru"] },
  {
    cmd: "cat now.txt",
    out: [
      "→ shipping loan-renewal de-linking + the release revamp",
      "→ growing Wavy — live on the App Store & Google Play",
      "→ learning in public: AI_prep, backend_prep, DSA_prep",
    ],
  },
  { cmd: "ls off-hours/", out: ["badminton/  leetcode/  fitness/  podcast/"] },
  { cmd: "echo $LEETCODE", out: ["Knight · 1,126 solved · contest rating 1912"] },
];

export default function About() {
  const termRef = useRef(null);
  const termIn = useInView(termRef, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <section id="about" className="section about" data-tint="peri">
      <div className="wrap">
        <SectionHead
          num="01"
          label="About"
          title={
            <>
              Built from the <em>last bench</em>.
            </>
          }
        />

        <div className="about__grid">
          <div className="about__copy">
            <Reveal as="p" className="about__lead">
              I’m Ankit — a software engineer at Rupeek in Bengaluru. I graduated from KL University in 2026 (B.Tech CSE,
              CGPA 9.64), and every role I’ve held, from a remote internship in New York to my full-time seat, was won
              off-campus.
            </Reveal>
            <Reveal as="p" delay={0.05}>
              My lane is the backend — and increasingly the AI that sits on top of it: LLM products with fallbacks,
              evals and guardrails rather than demos. At Rupeek I work on the de-linking of loan renewals and the release
              revamp. On my own time I build <strong>Wavy</strong>, my dating app, which is now live on both app stores.
            </Reveal>
            <Reveal as="p" delay={0.1}>
              Away from the keyboard I’m a three-time state badminton player, into fitness, and someone with an
              unhealthy relationship with LeetCode.
            </Reveal>
            <Reveal as="blockquote" className="pullquote" delay={0.15}>
              “I sat in the last bench and did what was required.”
              <cite>— how I describe my college years</cite>
            </Reveal>

            <Reveal as="dl" className="facts" delay={0.2}>
              <div>
                <dt className="mono">Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt className="mono">Every role</dt>
                <dd>Won off-campus</dd>
              </div>
              <div>
                <dt className="mono">Off the clock</dt>
                <dd>3× state badminton</dd>
              </div>
            </Reveal>
          </div>

          <Reveal className="term" delay={0.1} aria-label="A terminal summarising what I do">
            <div className="term__bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="mono">ankit@portfolio — zsh</span>
            </div>
            <div ref={termRef} className={`term__body mono${termIn ? " is-in" : ""}`}>
              {TERMINAL.map((b, i) => (
                <div className="term__block" key={b.cmd} style={{ "--d": `${0.3 + i * 0.45}s` }}>
                  <p className="term__cmd">
                    <span className="term__prompt">~ $</span> {b.cmd}
                  </p>
                  {b.out.map((line) => (
                    <p className="term__out" key={line}>
                      {line}
                    </p>
                  ))}
                </div>
              ))}
              <p className="term__cmd">
                <span className="term__prompt">~ $</span> <i className="term__caret" aria-hidden="true" />
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
