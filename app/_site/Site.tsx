import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import { CONTACT, PAGESPEED, concepts, copy, type Lang } from "./content";

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5z" />
      <path d="M8.5 8.5h7M8.5 11.5h4.5" />
    </svg>
  );
}

function ConceptTag({ text }: { text: string }) {
  return <span className="concept-tag">{text}</span>;
}

export default function Site({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const homeHref = lang === "es" ? "/es" : "/";
  const heroDesktop = concepts[0];
  const heroPhone = concepts[2];
  const proofPhone = concepts[1];

  return (
    <>
      <Reveal />
      <header className="site-header">
        <a className="wordmark" href={homeHref} aria-label={t.nav.home}>
          <img src="/mercatoria-logo.png" alt="Mercatoria" width={642} height={225} />
        </a>
        <nav className="desktop-nav" aria-label={lang === "es" ? "Navegación principal" : "Primary navigation"}>
          <a href="#work">{t.nav.work}</a>
          <a href="#included">{t.nav.included}</a>
          <a href="#process">{t.nav.process}</a>
          <a href="#faq">{t.nav.faq}</a>
        </nav>
        <div className="header-right">
          <div className="lang-toggle" aria-label={lang === "es" ? "Idioma" : "Language"}>
            <a href="/" hrefLang="en" lang="en" aria-current={lang === "en" ? "page" : undefined}>
              EN
            </a>
            <span aria-hidden="true">|</span>
            <a href="/es" hrefLang="es" lang="es" aria-current={lang === "es" ? "page" : undefined}>
              ES
            </a>
          </div>
          <a className="header-cta" href="#contact">
            {t.nav.cta}
          </a>
        </div>
      </header>

      <main>
        <section className="hero shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.h1}</h1>
            <p className="hero-intro">{t.hero.intro}</p>
            <div className="hero-actions">
              <a className="button button-chili" href="#contact">
                {t.hero.primary}
              </a>
              <a className="button button-outline" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                <ChatIcon />
                {t.hero.whatsapp}
              </a>
            </div>
            <ul className="hero-facts">
              {t.hero.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>

          <figure className="hero-shots">
            <div className="shot-desktop">
              <div className="browser-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{new URL(heroDesktop.url).host}</span>
              </div>
              <div className="shot-frame">
                <img
                  src={`/work/${heroDesktop.id}-desktop.webp`}
                  alt={t.work.desktopAlt(heroDesktop.name)}
                  width={1440}
                  height={900}
                  fetchPriority="high"
                />
                <ConceptTag text={t.label.concept} />
              </div>
            </div>
            <div className="shot-phone">
              <img src={`/work/${heroPhone.id}-phone.webp`} alt={t.work.phoneAlt(heroPhone.name)} width={780} height={1328} />
              <ConceptTag text={t.label.concept} />
            </div>
            <figcaption>{t.hero.caption}</figcaption>
          </figure>
        </section>

        <section className="work" id="work">
          <div className="shell">
            <div className="section-head work-head" data-reveal>
              <div>
                <p className="kicker">{t.work.kicker}</p>
                <h2>{t.work.h2}</h2>
              </div>
              <p className="work-note" role="note">
                {t.work.note}
              </p>
            </div>
            <div className="work-grid">
              {concepts.map((c, i) => (
                <article className={i === 0 ? "work-card is-wide" : "work-card"} key={c.id} data-reveal>
                  <a className="work-media" href={c.url} target="_blank" rel="noopener noreferrer">
                    <img
                      className="work-desktop"
                      src={`/work/${c.id}-desktop.webp`}
                      alt={t.work.desktopAlt(c.name)}
                      width={1440}
                      height={900}
                      loading="lazy"
                    />
                    <img
                      className="work-phone"
                      src={`/work/${c.id}-phone.webp`}
                      alt={t.work.phoneAlt(c.name)}
                      width={780}
                      height={1328}
                      loading="lazy"
                    />
                    <ConceptTag text={t.label.concept} />
                  </a>
                  <div className="work-meta">
                    <div>
                      <h3>{c.name}</h3>
                      <p>
                        {c.kind[lang]} · {c.place[lang]}
                      </p>
                    </div>
                    <a className="text-link" href={c.url} target="_blank" rel="noopener noreferrer">
                      {t.work.open} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="included shell" id="included">
          <div className="section-head" data-reveal>
            <p className="kicker">{t.included.kicker}</p>
            <h2>{t.included.h2}</h2>
          </div>
          <ol className="numbered">
            {t.included.items.map((item, i) => (
              <li key={item.title} data-reveal>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="proof" id="proof">
          <div className="shell">
            <div className="section-head" data-reveal>
              <p className="kicker">{t.proof.kicker}</p>
              <h2>{t.proof.h2}</h2>
            </div>
            <div className="proof-grid">
              <article className="proof-card proof-speed" data-reveal>
                <h3>{t.proof.speed.title}</h3>
                {PAGESPEED.score !== null ? (
                  <p className="speed-score">
                    <strong>{PAGESPEED.score}</strong>
                    <span>/100 · {t.proof.speed.scoreLabel}</span>
                  </p>
                ) : (
                  <p className="speed-gauge" aria-hidden="true">
                    PageSpeed
                  </p>
                )}
                <p>{PAGESPEED.score !== null ? t.proof.speed.textScore(PAGESPEED.site) : t.proof.speed.textNoScore(PAGESPEED.site)}</p>
                <a className="text-link" href={PAGESPEED.reportUrl} target="_blank" rel="noopener noreferrer">
                  {t.proof.speed.link} <span aria-hidden="true">↗</span>
                </a>
              </article>

              <article className="proof-card proof-phone" data-reveal>
                <div className="proof-phone-shot">
                  <img
                    src={`/work/${proofPhone.id}-phone.webp`}
                    alt={t.work.phoneAlt(proofPhone.name)}
                    width={780}
                    height={1328}
                    loading="lazy"
                  />
                  <ConceptTag text={t.label.concept} />
                </div>
                <div>
                  <h3>{t.proof.phone.title}</h3>
                  <p>{t.proof.phone.text}</p>
                </div>
              </article>

              <article className="proof-card proof-search" data-reveal>
                <h3>{t.proof.search.title}</h3>
                <div className="serp" aria-label={t.label.mockup}>
                  <span className="concept-tag serp-tag">{t.label.mockup}</span>
                  <div className="serp-site">
                    <span className="serp-favicon" aria-hidden="true">
                      T
                    </span>
                    <span>
                      <b>Tres Machos</b>
                      <small>https://tresmachos.vercel.app</small>
                    </span>
                  </div>
                  <p className="serp-title">{t.proof.search.resultTitle}</p>
                  <p className="serp-text">{t.proof.search.resultText}</p>
                </div>
                <p>{t.proof.search.text}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="process" id="process">
          <div className="shell">
            <div className="section-head" data-reveal>
              <p className="kicker light">{t.process.kicker}</p>
              <h2>{t.process.h2}</h2>
            </div>
            <ol className="steps">
              {t.process.steps.map((s, i) => (
                <li key={s.title} data-reveal>
                  <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="faq shell" id="faq">
          <div className="section-head" data-reveal>
            <p className="kicker">{t.faq.kicker}</p>
            <h2>{t.faq.h2}</h2>
          </div>
          <div className="faq-list" data-reveal>
            {t.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="shell contact-grid">
            <div className="contact-copy" data-reveal>
              <p className="kicker light">{t.contact.kicker}</p>
              <h2>{t.contact.h2}</h2>
              <p>{t.contact.text}</p>
              <div className="whatsapp-box">
                <p>{t.contact.whatsappPrompt}</p>
                <a className="button button-whatsapp" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                  <ChatIcon />
                  {t.hero.whatsapp}
                </a>
              </div>
              <div className="contact-direct">
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
              </div>
            </div>
            <div data-reveal>
              <ContactForm lang={lang} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer shell">
        <a className="wordmark footer-wordmark" href={homeHref}>
          <img src="/mercatoria-logo.png" alt="Mercatoria" width={642} height={225} />
        </a>
        <p>{t.footer.tagline}</p>
        <p className="footer-fine">{t.footer.fine}</p>
        <p>© {new Date().getFullYear()} Mercatoria</p>
      </footer>

      <a className="mobile-cta" href="#contact">
        {t.mobileCta}
      </a>
    </>
  );
}
