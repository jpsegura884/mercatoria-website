import Carousel from "./Carousel";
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

function ArrowDown() {
  return (
    <svg className="hero-arrow" viewBox="0 0 120 90" aria-hidden="true">
      <path className="hero-arrow-line" d="M14 8c40 4 74 18 76 62" />
      <path className="hero-arrow-head" d="M74 58l16 16 14-20" />
    </svg>
  );
}

function ConceptTag({ text }: { text: string }) {
  return <span className="concept-tag">{text}</span>;
}

export default function Site({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const homeHref = lang === "es" ? "/es" : "/";
  const heroDesktop = concepts.find((c) => c.id === "tres-machos")!;
  const heroPhone = concepts.find((c) => c.id === "athletic-applications")!;
  const proofPhone = concepts.find((c) => c.id === "sacred-cow")!;

  return (
    <>
      <Reveal />
      <div className="top-band">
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

        <section className="hero" id="top">
          <div className="hero-copy shell" data-shrink>
            <h1>{t.hero.h1}</h1>
            <p className="hero-intro">
              {t.hero.intro}
              <br />
              <strong>{t.hero.question}</strong>
            </p>
            <ArrowDown />
            <div className="hero-actions">
              <a className="button button-neon" href="#contact">
                {t.hero.primary}
              </a>
              <a className="button button-ghost" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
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

          <figure className="hero-shots shell" data-shrink>
            <div className="shot-desktop">
              <div className="browser-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{new URL(heroDesktop.url).host}</span>
                <span className="bar-tag">{t.label.concept}</span>
              </div>
              <div className="shot-frame">
                <img
                  src={`/work/${heroDesktop.id}-desktop.webp`}
                  alt={t.work.desktopAlt(heroDesktop.name)}
                  width={1440}
                  height={900}
                  fetchPriority="high"
                />
              </div>
            </div>
            <div className="shot-phone">
              <img src={`/work/${heroPhone.id}-phone.webp`} alt={t.work.phoneAlt(heroPhone.name)} width={780} height={1328} />
              <ConceptTag text={t.label.concept} />
            </div>
            <figcaption>{t.hero.caption}</figcaption>
          </figure>
        </section>
      </div>

      <main>
        <section className="work" id="work">
          <div className="shell" data-shrink>
            <div className="section-head work-head" data-reveal>
              <div>
                <p className="kicker">{t.work.kicker}</p>
                <h2>{t.work.h2}</h2>
              </div>
              <p className="work-note" role="note">
                {t.work.note}
              </p>
            </div>
          </div>
          <div data-shrink>
            <Carousel
              items={concepts}
              lang={lang}
              labels={{
                concept: t.label.concept,
                open: t.work.open,
                desktopAlt: concepts.map((c) => t.work.desktopAlt(c.name)),
                phoneAlt: concepts.map((c) => t.work.phoneAlt(c.name)),
              }}
            />
            <p className="carousel-hint shell">
              <span className="hint-mouse">{t.work.hint}</span>
              <span className="hint-touch">{t.work.hintTouch}</span>
            </p>
          </div>
        </section>

        <section className="included" id="included">
          <div className="shell" data-shrink>
            <div className="section-head" data-reveal>
              <p className="kicker">{t.included.kicker}</p>
              <h2>{t.included.h2}</h2>
            </div>
            <ol className="boxes">
              {t.included.items.map((item, i) => (
                <li key={item.title} data-reveal>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="proof" id="proof">
          <div className="shell" data-shrink>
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
                <p>{PAGESPEED.score !== null ? t.proof.speed.textScore : t.proof.speed.textNoScore}</p>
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
          <div className="shell" data-shrink>
            <div className="section-head" data-reveal>
              <p className="kicker">{t.process.kicker}</p>
              <h2>{t.process.h2}</h2>
            </div>
            <ol className="zigzag">
              {t.process.steps.map((st, i) => (
                <li key={st.title} className={`zz-step zz-${i + 1}`} data-reveal>
                  <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </li>
              ))}
              <li className="zz-arrow zz-a1" aria-hidden="true">
                <svg className="curve" viewBox="0 0 220 130">
                  <path d="M6 34 C 120 34, 176 52, 176 118" />
                  <path d="M162 102 L176 120 L190 102" />
                </svg>
                <svg className="down" viewBox="0 0 40 60">
                  <path d="M20 4 V52" />
                  <path d="M8 40 L20 54 L32 40" />
                </svg>
              </li>
              <li className="zz-arrow zz-a2" aria-hidden="true">
                <svg className="curve" viewBox="0 0 220 130">
                  <path d="M214 34 C 100 34, 44 52, 44 118" />
                  <path d="M30 102 L44 120 L58 102" />
                </svg>
                <svg className="down" viewBox="0 0 40 60">
                  <path d="M20 4 V52" />
                  <path d="M8 40 L20 54 L32 40" />
                </svg>
              </li>
            </ol>
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="shell faq-grid" data-shrink>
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
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="shell contact-stack">
            <div className="contact-copy" data-reveal>
              <p className="kicker">{t.contact.kicker}</p>
              <h2>{t.contact.h2}</h2>
              <p>{t.contact.text}</p>
              <div className="whatsapp-box">
                <p>{t.contact.whatsappPrompt}</p>
                <a className="button button-neon" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                  <ChatIcon />
                  {t.hero.whatsapp}
                </a>
              </div>
              <div className="contact-direct">
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
              </div>
            </div>
            <div className="stepper-wrap" data-reveal>
              <ContactForm lang={lang} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="wordmark footer-wordmark" href={homeHref}>
            <img src="/mercatoria-logo.png" alt="Mercatoria" width={642} height={225} />
          </a>
          <p>{t.footer.tagline}</p>
          <p>© {new Date().getFullYear()} Mercatoria</p>
          <p className="footer-fine">{t.footer.fine}</p>
        </div>
      </footer>

      <a className="mobile-cta" href="#contact">
        {t.mobileCta}
      </a>
    </>
  );
}
