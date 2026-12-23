import { useRef } from "react";
import { links } from "../data/profile";
import { Reveal, SectionHead } from "./ui";
import { AppStoreGlyph, PlayStoreGlyph } from "./Icons";

function StoreButton({ href, glyph, small, name }) {
  const inner = (
    <>
      <span className="store__glyph">{glyph}</span>
      <span className="store__text">
        <small>{small}</small>
        <strong>{name}</strong>
      </span>
    </>
  );
  // Until the real store URLs are pasted into data/profile.js the buttons stay inert.
  return href ? (
    <a className="store" href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <span className="store is-pending" role="img" aria-label={`${name} — link coming soon`}>
      {inner}
    </span>
  );
}

export default function Wavy() {
  const phone = useRef(null);

  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    phone.current?.style.setProperty("--ry", `${x * 26}deg`);
    phone.current?.style.setProperty("--rx", `${-y * 18}deg`);
  };
  const reset = () => {
    phone.current?.style.setProperty("--ry", "0deg");
    phone.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <section id="wavy" className="section wavy" data-tint="rose">
      <div className="wrap wavy__grid">
        <div className="wavy__copy">
          <SectionHead
            num="05"
            label="Wavy · my own product"
            title={
              <>
                I also built a dating app. It’s <em>live</em>.
              </>
            }
            lede="Wavy is my own product — self-initiated in January 2026 and now live on the App Store and Google Play. From a blank repo to two app stores, with the system architecture and networking designed along the way."
          />

          <Reveal className="wavy__stores" delay={0.1}>
            <StoreButton href={links.wavyAppStore} glyph={<AppStoreGlyph />} small="Download on the" name="App Store" />
            <StoreButton href={links.wavyPlayStore} glyph={<PlayStoreGlyph />} small="Get it on" name="Google Play" />
          </Reveal>

          <Reveal as="dl" className="wavy__facts" delay={0.15}>
            <div>
              <dt className="mono">Started</dt>
              <dd>Jan 2026</dd>
            </div>
            <div>
              <dt className="mono">Platforms</dt>
              <dd>iOS &amp; Android</dd>
            </div>
            <div>
              <dt className="mono">Role</dt>
              <dd>Builder &amp; engineer</dd>
            </div>
          </Reveal>
        </div>

        <Reveal className="phone-stage" onPointerMove={tilt} onPointerLeave={reset} delay={0.1}>
          <div className="phone" ref={phone} aria-hidden="true">
            <div className="phone__glow" />
            <div className="phone__body">
              <span className="phone__notch" />
              <div className="phone__screen">
                <div className="ripples">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <p className="phone__brand">wavy</p>
                <p className="phone__live mono">
                  <span className="pulse" /> live on iOS &amp; Android
                </p>
              </div>
            </div>
            <span className="float float--a mono">App Store</span>
            <span className="float float--b mono">Google Play</span>
            <span className="float float--c mono">Self-initiated</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
