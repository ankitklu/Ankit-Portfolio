import { useState } from "react";
import { learning, xPost, podcast } from "../data/work";
import { links } from "../data/profile";
import { Chip, LinkButton, Reveal, SectionHead } from "./ui";
import { ArrowUpRight, PlayIcon, StarIcon, XIcon } from "./Icons";

export function Learning() {
  return (
    <section id="learning" className="section learning" data-tint="teal">
      <div className="wrap">
        <SectionHead
          num="10"
          label="Learning in public"
          title={
            <>
              Notes, <em>in the open</em>.
            </>
          }
          lede="Four repositories where I study out loud — AI systems, backend engineering, DSA and Android. They’re messy on purpose; that’s the point."
        />

        <div className="lgrid">
          {learning.map((r, i) => (
            <Reveal
              as="a"
              key={r.repo}
              className="lcard"
              delay={(i % 2) * 0.07}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              data-hover
            >
              <div className="lcard__top">
                <p className="mono lcard__repo">ankitklu / {r.repo}</p>
                <ArrowUpRight className="lcard__arrow" />
              </div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <div className="chips">
                {r.topics.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <p className="lcard__meta mono">
                <span>
                  <StarIcon /> {r.stars}
                </span>
                <span>
                  <i className="langdot" aria-hidden="true" /> {r.lang}
                </span>
                <span>Updated {r.updated}</span>
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="xpost" delay={0.05}>
          <div className="xpost__label">
            <XIcon />
            <p className="mono">Build in public · {xPost.date}</p>
          </div>
          <blockquote>“{xPost.text}”</blockquote>
          <div className="xpost__foot">
            <ul className="mono">
              {xPost.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <LinkButton href={links.x} variant="ghost">
              Follow @ANKITKM32823
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Video() {
  const [play, setPlay] = useState(false);
  return (
    <div className="video">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${podcast.id}?autoplay=1&rel=0`}
          title={podcast.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video__poster" onClick={() => setPlay(true)} aria-label={`Play: ${podcast.title}`} data-hover>
          <img
            src={`https://i.ytimg.com/vi/${podcast.id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <span className="video__veil" />
          <span className="video__play">
            <PlayIcon />
          </span>
          <span className="video__ep mono">{podcast.show}</span>
        </button>
      )}
    </div>
  );
}

export function Podcast() {
  return (
    <section id="podcast" className="section podcast" data-tint="rose">
      <div className="wrap podcast__grid">
        <div>
          <SectionHead
            num="11"
            label="Podcast"
            title={
              <>
                Hear it <em>from me</em>.
              </>
            }
            lede="A conversation on the Tech Insights podcast about getting into Rupeek off-campus — the complete hiring process and interview insights."
          />
          <Reveal className="podcast__meta" delay={0.1}>
            <p className="mono">{podcast.show}</p>
            <p className="podcast__title">{podcast.title}</p>
            <p className="mono podcast__host">Hosted by {podcast.host}</p>
            <LinkButton href={podcast.url} variant="ghost">
              Watch on YouTube
            </LinkButton>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Video />
        </Reveal>
      </div>
    </section>
  );
}
