import Link from "next/link";
import { site } from "@/content/site";
import { FadeImg, AutoVideo, CopyEmail, ThemeToggle } from "@/components/client";

export default function Home() {
  const { links } = site;
  return (
    <main className="page">
      <div className="col stagger" style={{ display: "flex", flexDirection: "column", gap: 64 }}>
        {/* Intro */}
        <section className="stack" style={{ ["--gap" as string]: "24px" }}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/avatar.webp" alt="Ibraheem Olasupo" className="avatar" style={{ marginBottom: 16 }} />
            <h1 className="medium" style={{ fontSize: 16 }}>{site.name}</h1>
            <p className="muted">{site.role}</p>
          </div>
          <p style={{ maxWidth: 560 }}>{site.intro}</p>
          <div>
            <p className="label">Currently</p>
            <ul style={{ listStyle: "none", marginTop: 8, display: "grid", gap: 8 }} className="small muted">
              {site.currently.map((c) => {
                const l = site.currentlyLinks.find((x) => c.includes(x.name));
                const i = l ? c.indexOf(l.name) : -1;
                return (
                  <li key={c}>
                    ·&nbsp;{" "}
                    {!l ? (
                      c
                    ) : (
                      <>
                        {c.slice(0, i)}
                        <a href={l.href} target="_blank" rel="noreferrer" className="link-u" style={{ color: "var(--fg)" }}>
                          {l.name}
                        </a>
                        {c.slice(i + l.name.length)}
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="links">
            <a className="link-u" href={`mailto:${site.email}`}>Email</a>
            <a className="link-u" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link-u" href={links.x} target="_blank" rel="noreferrer">X</a>
            <a className="link-u" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link-u" href={links.dribbble} target="_blank" rel="noreferrer">Dribbble</a>
            <a className="link-u" href={links.resume} target="_blank" rel="noreferrer">Resume</a>
          </div>
        </section>

        {/* Selected work */}
        <section style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <h2 className="label" style={{ fontWeight: 400 }}>Selected work</h2>
          {site.work.map((w) => (
            <article key={w.slug} className="card stack" style={{ ["--gap" as string]: "16px" }}>
              <Link href={`/work/${w.slug}`} className="media" style={{ display: "block" }} aria-label={`${w.title} case study`}>
                {w.video ? <AutoVideo src={w.video} poster={w.image} label={`${w.title} demo`} /> : <FadeImg src={w.image} srcSet={w.imageSet} sizes="(min-width: 680px) 640px, calc(100vw - 40px)" alt="" position="50% 0%" />}
              </Link>
              <div className="title-row">
                <h3 className="medium" style={{ fontSize: 16 }}>
                  <Link href={`/work/${w.slug}`}>{w.title}</Link>
                </h3>
                <span className="xs mono faint">{w.meta}</span>
              </div>
              <p className="muted" style={{ maxWidth: 560 }}>{w.line}</p>
            </article>
          ))}
        </section>

        {/* Also */}
        <section className="also">
          <h2 className="label" style={{ fontWeight: 400, paddingBottom: 12 }}>Also</h2>
          {site.also.map((a) => {
            const soon = !a.href;
            const inner = (
              <>
                <span className="grow">
                  <span className={soon ? "faint medium" : "medium"}>{a.name}</span> <span className={soon ? "faint" : "muted"}>{a.text}</span>
                </span>
                <span className="xs mono faint">{a.meta}</span>
              </>
            );
            return a.href?.startsWith("/") ? (
              <Link key={a.name} href={a.href} className="row small">
                {inner}
              </Link>
            ) : a.href ? (
              <a key={a.name} href={a.href} target="_blank" rel="noreferrer" className="row small">
                {inner}
              </a>
            ) : (
              <div key={a.name} className="row small">
                {inner}
              </div>
            );
          })}
        </section>

        {/* About */}
        <section id="about" className="stack">
          <h2 className="label" style={{ fontWeight: 400 }}>About</h2>
          <div className="photos">
            {site.about.photos.map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p} src={p} alt={i === 0 ? "Ibraheem in a grey jumper" : "Ibraheem"} loading="lazy" />
            ))}
          </div>
          {site.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div style={{ paddingTop: 8 }}>
            {site.about.experience.map((e) => (
              <div key={e.company} className="row exp small">
                <span className="years xs mono faint">{e.years}</span>
                <span className="grow">
                  {e.company === site.company.name ? (
                    <a href={site.company.href} target="_blank" rel="noreferrer" className="medium link-u">
                      {e.company}
                    </a>
                  ) : (
                    <span className="medium">{e.company}</span>
                  )}{" "}
                  <span className="muted">{e.role}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="small muted">{site.about.outside}</p>
        </section>

        {/* Explorations */}
        <section aria-labelledby="explorations">
          <h2 id="explorations" className="label" style={{ fontWeight: 400, paddingBottom: 12 }}>Explorations</h2>
          <div style={{ marginBottom: 48 }}>
            {site.explorations.map((e) => (
              <a key={e.name} href={e.href} target="_blank" rel="noreferrer" className="row small">
                <span className="grow">
                  <span className="medium">{e.name}</span> <span className="muted">{e.text}</span>
                </span>
                <span className="xs mono faint">
                  Framer <span className="arrow arrow-ne">↗</span>
                </span>
              </a>
            ))}
          </div>
          <div className="marquee">
            <div className="marquee-track">
              {[0, 1].map((copy) =>
                Array.from({ length: 11 }, (_, i) => (
                  <div key={`${copy}-${i}`} className="ex-card" aria-hidden={copy === 1 ? true : undefined}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/media/explore/s${String(i + 1).padStart(2, "0")}.webp`} alt={copy === 1 ? "" : "Mobile app screen exploration"} loading="lazy" decoding="async" />
                  </div>
                )),
              )}
            </div>
          </div>
        </section>

        {/* Elsewhere */}
        <section className="elsewhere">
          <h2 className="label" style={{ fontWeight: 400, paddingBottom: 12 }}>Elsewhere</h2>
          <div className="row small">
            <span className="grow">
              <a href={`mailto:${site.email}`} className="medium">Email</a> <span className="muted">{site.email}</span>
            </span>
            <CopyEmail email={site.email} />
          </div>
          {[
            ["LinkedIn", "ibraheemolasupo", links.linkedin],
            ["X", "@Chumskiii", links.x],
            ["GitHub", "blakwizard", links.github],
            ["Dribbble", "ibraheemolasupo", links.dribbble],
          ].map(([n, h, href]) => (
            <a key={n} href={href} target="_blank" rel="noreferrer" className="row small">
              <span className="grow">
                <span className="medium">{n}</span> <span className="muted">{h}</span>
              </span>
              <span className="xs faint arrow arrow-ne">↗</span>
            </a>
          ))}
        </section>

        <footer className="foot">
          <p className="xs faint">© 2026 Ibraheem Olasupo</p>
          <ThemeToggle />
        </footer>
      </div>
    </main>
  );
}
