import { useRef, useState } from "react";
import { profile, links } from "../data/profile";
import { Reveal, SectionHead } from "./ui";
import { ArrowUpRight, CheckIcon, CodeIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, XIcon } from "./Icons";

// Contact form delivery.
//  • If the three VITE_EMAILJS_* variables are set (Vercel → Settings → Environment Variables),
//    the form sends through EmailJS using the same fields as the old site's template:
//    name, email, subject, message.
//  • Otherwise it falls back to opening the visitor's mail app with the message pre-filled,
//    so the form never silently fails.
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const hasEmailJs = Boolean(EMAILJS.service && EMAILJS.template && EMAILJS.key);

const SOCIALS = [
  { label: "GitHub", handle: "@ankitklu", url: links.github, Icon: GitHubIcon },
  { label: "LinkedIn", handle: "ankitkumarmishra060702", url: links.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", handle: "ankitkm1015", url: links.leetcode, Icon: CodeIcon },
  { label: "X", handle: "@ANKITKM32823", url: links.x, Icon: XIcon },
];

export default function Contact() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the address is visible anyway */
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(form.current);
    if (data.get("company")) return setStatus("sent"); // honeypot: pretend success to bots
    setStatus("sending");
    try {
      if (hasEmailJs) {
        const emailjs = (await import("@emailjs/browser")).default;
        await emailjs.sendForm(EMAILJS.service, EMAILJS.template, form.current, { publicKey: EMAILJS.key });
      } else {
        const subject = encodeURIComponent(data.get("subject") || `Hello from ${data.get("name")}`);
        const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      }
      form.current.reset();
      setStatus("sent");
    } catch (err) {
      console.error("Contact form failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section contact" data-tint="ember">
      <div className="wrap">
        <SectionHead
          num="12"
          label="Contact"
          title={
            <>
              Let’s build something <em>worth exploring</em>.
            </>
          }
          lede="Whether it’s backend, AI systems, a product idea or just a game of badminton — my inbox is open."
        />

        <div className="contact__grid">
          <Reveal className="contact__side">
            <p className="mono contact__label">Email</p>
            <div className="contact__mail">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address" className="iconbtn">
                {copied ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            <p className="mono contact__label">Elsewhere</p>
            <ul className="socials">
              {SOCIALS.map(({ label, handle, url, Icon }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" data-hover>
                    <Icon />
                    <span>{label}</span>
                    <em className="mono">{handle}</em>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <form ref={form} className="form" onSubmit={onSubmit} noValidate={false}>
              <div className="form__row">
                <label>
                  <span className="mono">Name</span>
                  <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
                </label>
                <label>
                  <span className="mono">Email</span>
                  <input name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
                </label>
              </div>
              <label>
                <span className="mono">Subject</span>
                <input name="subject" type="text" required placeholder="What’s this about?" />
              </label>
              <label>
                <span className="mono">Message</span>
                <textarea name="message" rows={5} required placeholder="Tell me a little about it…" />
              </label>
              {/* Honeypot — hidden from people, tempting to bots */}
              <input name="company" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

              <div className="form__foot">
                <button type="submit" className="btn btn--solid" disabled={status === "sending"}>
                  <span>{status === "sending" ? "Sending…" : "Send message"}</span>
                  <MailIcon className="btn__ico" />
                </button>
                <p className={"form__status mono is-" + status} role="status" aria-live="polite">
                  {status === "sent" && (hasEmailJs ? "Sent — I’ll reply soon." : "Opening your mail app…")}
                  {status === "error" && "Couldn’t send. Email me directly instead."}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
