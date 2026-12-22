import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles } from "@/content/writing";
import { FadeImg, ThemeToggle } from "@/components/client";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? { title: `${a.title} · Ibraheem Olasupo`, description: a.summary } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <main className="page" style={{ paddingTop: 64 }}>
      <article className="stagger" style={{ display: "grid", gap: 56 }}>
        <header className="col" style={{ display: "grid", gap: 16, width: "100%" }}>
          <Link href="/" className="back" style={{ marginBottom: 24 }}>
            <span className="arrow">←</span> Ibraheem Olasupo
          </Link>
          <p className="label">
            Writing · {a.date} · {a.readTime}
          </p>
          <h1 style={{ fontSize: 28, lineHeight: 1.25, fontWeight: 500 }}>{a.title}</h1>
          <p className="muted" style={{ fontSize: 20, lineHeight: 1.5 }}>{a.summary}</p>
        </header>

        <figure>
          <div className="media" style={{ aspectRatio: String(a.cover.aspect) }}>
            <FadeImg src={a.cover.src} alt={a.cover.alt} position="50% 50%" priority />
          </div>
        </figure>

        <div className="col prose" style={{ width: "100%" }}>
          {a.body.map((b, i) => ("h" in b ? <h2 key={i}>{b.h}</h2> : <p key={i}>{b.p}</p>))}
        </div>

        <footer className="col foot" style={{ width: "100%", borderTop: "1px solid var(--line)", paddingTop: 24 }}>
          <Link href="/" className="xs faint">← All work</Link>
          <ThemeToggle />
        </footer>
      </article>
    </main>
  );
}
