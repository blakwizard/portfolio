"use client";

import { useEffect, useRef, useState } from "react";

/** Image that fades in once loaded. */
export function FadeImg({ src, alt, position, priority }: { src: string; alt: string; position?: string; priority?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={loaded ? "loaded" : undefined}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const set = (d: boolean) => {
    const el = document.documentElement;
    if (d) el.dataset.theme = "dark";
    else delete el.dataset.theme;
    try {
      localStorage.setItem("io-theme", d ? "dark" : "light");
    } catch {}
    // Force Chrome to repaint inherited colours.
    el.style.display = "none";
    void el.offsetHeight;
    el.style.display = "";
    setDark(d);
  };
  return (
    <div className="xs" role="group" aria-label="Theme">
      <button type="button" onClick={() => set(false)} className={dark ? "faint" : undefined} aria-pressed={!dark}>
        Light
      </button>
      <span className="faint"> / </span>
      <button type="button" onClick={() => set(true)} className={dark ? undefined : "faint"} aria-pressed={dark}>
        Dark
      </button>
    </div>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="xs mono faint"
      onClick={() => {
        navigator.clipboard?.writeText(email).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        });
      }}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}

export function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="acc" data-open={open}>
      <button type="button" className="acc-head" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{title}</span>
        <span className="acc-plus" aria-hidden>
          +
        </span>
      </button>
      <div className="acc-panel" inert={!open}>
        <div>{children}</div>
      </div>
    </div>
  );
}

export function Toc({ items }: { items: { id: string; nav: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="toc" aria-label="On this page">
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} aria-current={active === i.id}>
          {i.nav}
        </a>
      ))}
    </nav>
  );
}
