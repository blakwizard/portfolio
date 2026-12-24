import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies } from "@/content/site";
import type { Block, Media } from "@/content/types";
import { Accordion, AutoVideo, FadeImg, ThemeToggle, Toc } from "@/components/client";

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  return cs ? { title: `${cs.title} · Ibraheem Olasupo`, description: cs.pitch } : {};
}

function MediaBox({ m, priority }: { m: Media; priority?: boolean }) {
  return (
    <figure>
      <div className="media" style={{ aspectRatio: String(m.aspect ?? 16 / 10) }}>
        {m.video ? <AutoVideo src={m.video} poster={m.src} label={m.alt} /> : <FadeImg src={m.src} srcSet={m.srcSet} sizes="(min-width: 960px) 920px, calc(100vw - 40px)" alt={m.alt} position={m.position ?? "50% 0%"} priority={priority} />}
      </div>
      {m.caption && <figcaption className="xs faint" style={{ marginTop: 8 }}>{m.caption}</figcaption>}
    </figure>
  );
}

function DecisionBody({ d }: { d: { context: string; decision: string; tradeoff: string; principle: string } }) {
  return (
    <div className="decision-body">
      <dl style={{ display: "grid", gap: 16 }}>
        {(
          [
            ["Context", d.context],
            ["Decision", d.decision],
            ["Trade-off", d.tradeoff],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="cdt">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="principle">{d.principle}</p>
    </div>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p className={`col${b.muted ? " muted" : ""}`} style={{ width: "100%" }}>{b.text}</p>;
    case "principle":
      return <p className="col principle" style={{ width: "100%" }}>{b.text}</p>;
    case "list":
      return (
        <ul className="col problem-list">
          {b.items.map((i) => (
            <li key={i.title}>
              <span className="medium">{i.title}</span> <span className="muted">{i.text}</span>
            </li>
          ))}
        </ul>
      );
    case "media":
      return <MediaBox m={b.media} />;
    case "personas":
      return (
        <div className="col persona-grid">
          {b.items.map((p) => (
            <div key={p.name} className={`persona${b.items.length === 1 ? " solo" : ""}`}>
              <p className="medium">{p.name}</p>
              <p className="small faint">{p.role}</p>
              <p className="small muted" style={{ marginTop: 12 }}>{p.line}</p>
              <p className="small" style={{ marginTop: 12 }}>{p.question}</p>
            </div>
          ))}
        </div>
      );
    case "flow":
      return (
        <ol className="col flow small">
          {b.lanes.map((l) => (
            <li key={l.title}>
              <span className="medium">{l.title}</span>
              <span className="steps muted">{l.steps}</span>
            </li>
          ))}
        </ol>
      );
    case "decisions": {
      if (b.items.some((d) => d.media)) {
        return (
          <div style={{ display: "grid", gap: 72 }}>
            {b.items.map((d) => (
              <div key={d.title} style={{ display: "grid", gap: 32 }}>
                <div className="col" style={{ width: "100%", borderTop: "1px solid var(--line)", paddingTop: 24, display: "grid", gap: 16 }}>
                  <h3 style={{ fontSize: 20, lineHeight: 1.4, fontWeight: 500 }}>{d.title}</h3>
                  <DecisionBody d={d} />
                </div>
                {d.media?.map((m) => <MediaBox key={m.src} m={m} />)}
              </div>
            ))}
          </div>
        );
      }
      const [first, ...rest] = b.items;
      return (
        <div className="col" style={{ display: "grid", gap: 40 }}>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 24, display: "grid", gap: 16 }}>
            <h3 style={{ fontSize: 20, lineHeight: 1.4, fontWeight: 500 }}>{first.title}</h3>
            <DecisionBody d={first} />
          </div>
          {rest.length > 0 && (
            <div>
              {rest.map((d) => (
                <Accordion key={d.title} title={d.title}>
                  <DecisionBody d={d} />
                </Accordion>
              ))}
            </div>
          )}
        </div>
      );
    }
    case "features": {
      const withMedia = b.items.filter((f) => f.media);
      const plain = b.items.filter((f) => !f.media);
      return (
        <div style={{ display: "grid", gap: 56 }}>
          {withMedia.map((f) => (
            <div key={f.title} style={{ display: "grid", gap: 12 }}>
              <MediaBox m={f.media!} />
              <div className="col" style={{ width: "100%" }}>
                <p className="medium">{f.title}</p>
                <p className="muted">{f.text}</p>
              </div>
            </div>
          ))}
          {plain.length > 0 && (
            <div className="col feature-list" style={{ width: "100%" }}>
              {plain.map((f) => (
                <div key={f.title}>
                  <p className="medium small">{f.title}</p>
                  <p className="small muted">{f.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    case "takeaways":
      return (
        <div className="col" style={{ display: "grid", gap: 20 }}>
          {b.items.map((t) => (
            <div key={t.title}>
              <p className="takeaway-title">{t.title}</p>
              {t.text && <p className="muted">{t.text}</p>}
            </div>
          ))}
        </div>
      );
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <main className="page" style={{ paddingTop: 64 }}>
      <Toc items={cs.sections.map(({ id, nav }) => ({ id, nav }))} />
      <div className="stagger" style={{ display: "grid", gap: 72 }}>
        <header className="col" style={{ display: "grid", gap: 16, width: "100%" }}>
          <Link href="/" className="back" style={{ marginBottom: 24 }}>
            <span className="arrow">←</span> Ibraheem Olasupo
          </Link>
          <p className="label">{cs.eyebrow}</p>
          <h1 style={{ fontSize: 28, lineHeight: 1.2, fontWeight: 500 }}>{cs.title}</h1>
          <p className="muted" style={{ fontSize: 20, lineHeight: 1.5 }}>{cs.pitch}</p>
          <dl className="meta">
            {(
              [
                ["Role", cs.meta.role],
                ["Timeline", cs.meta.timeline],
                ["Type", cs.meta.type],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div>
              <dt>Links</dt>
              <dd style={{ display: "flex", gap: 12 }}>
                <a href={cs.live} target="_blank" rel="noreferrer">{cs.liveLabel ?? "Live demo"} <span className="arrow arrow-ne">↗</span></a>
                {cs.github && <a href={cs.github} target="_blank" rel="noreferrer">GitHub <span className="arrow arrow-ne">↗</span></a>}
              </dd>
            </div>
          </dl>
        </header>

        <MediaBox m={cs.hero} priority />

        {cs.sections.map((s) => (
          <section key={s.id} id={s.id} className="section" style={{ display: "grid", gap: 20 }}>
            <div className="col" style={{ width: "100%", display: "grid", gap: 8 }}>
              <p className="label">{s.eyebrow}</p>
              {s.title && <h2>{s.title}</h2>}
            </div>
            {s.blocks.map((b, i) => (
              <BlockView key={i} b={b} />
            ))}
          </section>
        ))}

        <section className="col" style={{ width: "100%", borderTop: "1px solid var(--line)", paddingTop: 32, display: "grid", gap: 16 }}>
          <p className="label">{cs.endLabel ?? "Try it"}</p>
          <p className="muted">{cs.tryIt}</p>
          <div className="status">
            <a href={cs.live} target="_blank" rel="noreferrer" className="medium">{cs.liveCta ?? "Open the live demo"} <span className="arrow arrow-ne">↗</span></a>
            {cs.github && <a href={cs.github} target="_blank" rel="noreferrer" className="medium">View on GitHub <span className="arrow arrow-ne">↗</span></a>}
          </div>
          {cs.next && (
            <div className="next">
              <span className="faint">Next project</span>
              <Link href={`/work/${cs.next.slug}`} className="medium">
                {cs.next.title} <span className="arrow arrow-r">→</span>
              </Link>
            </div>
          )}
          <div className="foot" style={{ paddingTop: 48 }}>
            <Link href="/" className="xs faint">← All work</Link>
            <ThemeToggle />
          </div>
        </section>
      </div>
    </main>
  );
}
